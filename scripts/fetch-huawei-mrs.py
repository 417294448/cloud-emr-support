#!/usr/bin/env python3
"""抓取华为云 MRS 组件版本一览表与集群版本生命周期，更新 huawei-mrs-application-version-info.json。"""

import json
import re
import subprocess
from datetime import date
from pathlib import Path
from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parent.parent
JSON_PATH = ROOT / "huawei-mrs-application-version-info.json"
COMPONENTS_URL = "https://support.huaweicloud.com/intl/zh-cn/productdesc-mrs/mrs_08_0005.html"
LIFECYCLE_URL = "https://support.huaweicloud.com/intl/zh-cn/bulletin-mrs/mrs_13_000014.html"
USER_AGENT = "Mozilla/5.0"
CURL_ARGS = ["-k", "-sL", "-A", USER_AGENT]

# 首次抓取（JSON 尚不存在）时使用的支持政策说明；之后沿用 JSON 里已有的人工维护版本。
DEFAULT_POLICY = {
    "source": COMPONENTS_URL,
    "lifecycleSource": LIFECYCLE_URL,
    "note": {
        "en": "MRS offers two cluster version types: Normal (a.b.c.d) and LTS (a.b.c-LTS.d). EOM falls 2 years after release, EOFS 1 year after EOM, and EOS 6 months after EOFS. LTS clusters support in-place upgrades across one major version; Normal clusters cannot be upgraded and must be migrated. Components cannot be upgraded individually. Versions not marked as open to all are in restricted use and must be enabled via a support ticket.",
        "zh": "MRS 提供普通版（a.b.c.d）与 LTS 版（a.b.c-LTS.d）两种集群版本。EOM 为版本发布后 2 年，EOFS 为 EOM 后 1 年，EOS 为 EOFS 后 0.5 年。LTS 版集群支持跨一个大版本的原地升级；普通版集群不支持升级，需迁移至新版本。集群内各组件不支持单独升级。未标记为全网开放的版本处于受限使用阶段，需提交工单申请开通。",
    },
    "milestones": {
        "EOM": {
            "en": "End of Marketing — the version is no longer deployed; no new clusters can be created on it.",
            "zh": "停止销售 — 停止该云服务版本的部署，现网中不再部署该版本。",
        },
        "EOFS": {
            "en": "End of Full Support — ordinary bug fixes stop; only critical issues, security fixes and upgrades are handled.",
            "zh": "停止全面支持 — 停止普通软件 BUG 修复，仅执行致命问题修复、安全类问题修复以及升级等操作。",
        },
        "EOS": {
            "en": "End of Service — the version can no longer be used; running clusters must upgrade to a newer version.",
            "zh": "停止服务 — 停止该云服务版本的使用，现网版本需要升级到新的云服务版本。",
        },
    },
}

# 同一组件在不同表格中的写法不一致，统一成单一键，避免拆成两行半空的行。
# 「（包含在Spark中）」之类的括注只是说明组件随宿主服务一起发布，并非组件名的一部分。
_CANONICAL_COMPONENT_NAMES = {
    "Yarn": "YARN",
    "Opentsdb": "OpenTSDB",
}

# 生命周期表的「状态」列：中文状态值统一成英文常量，由前端按语言翻译。
_STATUS_MAP = {
    "已发布": "Released",
}


def curl(url: str) -> str:
    result = subprocess.run(
        ["curl", *CURL_ARGS, url],
        capture_output=True,
        # Windows 下 subprocess 默认用 locale 编码（gbk）解码 stdout，抓取 UTF-8
        # 页面会抛 UnicodeDecodeError 导致输出为 None；显式按 UTF-8 解码。
        encoding="utf-8",
        errors="replace",
        check=False,
    )
    if result.returncode != 0:
        raise RuntimeError(f"curl failed for {url}: {result.stderr}")
    return result.stdout


def load_json():
    if JSON_PATH.exists():
        return json.loads(JSON_PATH.read_text(encoding="utf-8"))
    return {}


def save_json(data):
    JSON_PATH.write_text(
        json.dumps(data, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )


def clean_text(t):
    if not t:
        return ""
    return re.sub(r"\s+", " ", t.replace("\xa0", " ").replace("　", " ")).strip()


def table_rows(table):
    rows = []
    for tr in table.find_all("tr"):
        cells = [clean_text(c.get_text(" ")) for c in tr.find_all(["th", "td"])]
        if cells and any(cells):
            rows.append(cells)
    return rows


def canonical_component(name: str) -> str:
    name = re.sub(r"[（(][^）)]*[）)]\s*$", "", name).strip()
    return _CANONICAL_COMPONENT_NAMES.get(name, name)


def version_tuple(label: str):
    return tuple(int(x) for x in re.findall(r"\d+", label))


def parse_components(html: str):
    """解析组件版本一览表：表 1 为在售版本，表 2 为已下线版本（以表格前的 h4 标题是否含「下线」区分）。"""
    soup = BeautifulSoup(html, "html.parser")
    current, offline = [], []
    applications = {}
    for table in soup.find_all("table"):
        rows = table_rows(table)
        if len(rows) < 2 or "组件" not in rows[0][0]:
            continue
        heading = table.find_previous(["h2", "h3", "h4", "h5"])
        caption = table.find("caption")
        context = (heading.get_text() if heading else "") + (caption.get_text() if caption else "")
        bucket = offline if "下线" in context else current
        releases = rows[0][1:]
        for r in releases:
            if r not in current and r not in offline:
                bucket.append(r)
        for row in rows[1:]:
            app = canonical_component(row[0])
            if not app:
                continue
            for i, release in enumerate(releases):
                val = row[i + 1] if i + 1 < len(row) else ""
                applications.setdefault(app, {})[release] = None if val in ("", "-", "—") else val
    # 页面里两张表都是旧版本在左、新版本在右；统一成新版本在前，在售版本整体排在已下线版本之前。
    current.sort(key=version_tuple, reverse=True)
    offline.sort(key=version_tuple, reverse=True)
    releases = current + offline
    for app in applications:
        applications[app] = {r: applications[app].get(r) for r in releases}
    return releases, current, applications


def normalize_date(s: str):
    """把 2025.10.30 转换为 ISO 8601 的 2025-10-30。"""
    m = re.match(r"^(\d{4})\.(\d{1,2})\.(\d{1,2})$", s or "")
    if not m:
        return s or None
    return f"{m.group(1)}-{int(m.group(2)):02d}-{int(m.group(3)):02d}"


def parse_lifecycle(html: str):
    """解析生命周期页里所有「版本名称 | 状态 | 发布时间 | EOM | EOFS | EOS」表（普通版与 LTS 版各一张）。

    版本名称加粗表示「全网开放的不受限版本」，其余为受限使用阶段（需提交工单开通）。
    """
    soup = BeautifulSoup(html, "html.parser")
    lifecycle = []
    for table in soup.find_all("table"):
        rows = table.find_all("tr")
        if not rows:
            continue
        header = [clean_text(c.get_text(" ")) for c in rows[0].find_all(["th", "td"])]
        if not header or "版本名称" not in header[0]:
            continue

        def idx(keyword):
            for i, h in enumerate(header):
                if keyword in h:
                    return i
            return -1

        i_status, i_ga, i_eom, i_eofs, i_eos = idx("状态"), idx("发布"), idx("EOM"), idx("EOFS"), idx("EOS")
        for tr in rows[1:]:
            cells = tr.find_all(["th", "td"])
            texts = [clean_text(c.get_text(" ")) for c in cells]
            if not texts or not texts[0]:
                continue

            def cell(i):
                return texts[i] if 0 <= i < len(texts) else ""

            version = texts[0]
            status = cell(i_status)
            lifecycle.append({
                "version": version,
                "track": "LTS" if "LTS" in version else "Normal",
                "status": _STATUS_MAP.get(status, status) or None,
                "releaseDate": normalize_date(cell(i_ga)),
                "eom": normalize_date(cell(i_eom)),
                "eofs": normalize_date(cell(i_eofs)),
                "eos": normalize_date(cell(i_eos)),
                "openToAll": bool(cells[0].find(["strong", "b"])),
            })
    return lifecycle


def match_lifecycle_keys(release: str, lifecycle):
    """把组件表里的版本标签映射到生命周期表的版本名称。

    - "MRS 3.6.0-LTS.x" → "MRS 3.6.0-LTS" 以及其补丁行 "MRS 3.6.0-LTS.1" …
    - "MRS 1.9.x"       → "MRS 1.9.x"（生命周期表本身就按 .x 分组）
    - "MRS 3.1.0"       → "MRS 3.1.0"
    - "MRS 3.0.5"       → 无精确行时回退到 "MRS 3.0.x"
    """
    names = [row["version"] for row in lifecycle]
    if release in names:
        return [release]
    if release.endswith(".x"):
        base = release[:-2]
        hits = [n for n in names if n == base or n.startswith(base + ".")]
        if hits:
            return hits
    m = re.match(r"^(MRS \d+\.\d+)\.", release)
    if m and (m.group(1) + ".x") in names:
        return [m.group(1) + ".x"]
    return []


def merge_descriptions(existing, all_apps):
    return {app: existing[app] for app in sorted(all_apps) if app in existing}


def main():
    existing = load_json()

    releases, current, applications = parse_components(curl(COMPONENTS_URL))
    print(f"[Huawei] Releases: {releases}")
    print(f"[Huawei] {len(applications)} components")

    lifecycle = parse_lifecycle(curl(LIFECYCLE_URL))
    print(f"[Huawei] Lifecycle rows: {len(lifecycle)}")

    release_info = {}
    for r in releases:
        keys = match_lifecycle_keys(r, lifecycle)
        if not keys:
            print(f"[Huawei] Note: no lifecycle row yet for {r}")
        release_info[r] = {
            "catalog": "current" if r in current else "offline",
            "lifecycleKeys": keys,
        }

    missing = sorted(set(applications) - set(existing.get("applicationDescriptions", {})))
    if missing:
        print(f"[Huawei] 新组件缺描述（请补 {{en, zh}}）: {missing}")

    data = {
        # dataAsOf 取本次抓取运行日期（最近一次刷新时间）。
        "dataAsOf": date.today().isoformat(),
        "standardSupportPolicy": existing.get("standardSupportPolicy") or DEFAULT_POLICY,
        "applicationDescriptions": merge_descriptions(
            existing.get("applicationDescriptions", {}), applications.keys()
        ),
        "releases": releases or existing.get("releases", []),
        "releaseInfo": release_info or existing.get("releaseInfo", {}),
        "applications": applications or existing.get("applications", {}),
        "lifecycle": lifecycle or existing.get("lifecycle", []),
    }
    save_json(data)
    print(f"[Huawei] Saved {JSON_PATH}")


if __name__ == "__main__":
    main()
