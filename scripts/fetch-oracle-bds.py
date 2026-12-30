#!/usr/bin/env python3
"""抓取 Oracle Big Data Service (BDS) 的发行版本映射与 ODH 组件版本，更新 oracle-bds-application-version-info.json。"""

import json
import re
import subprocess
from datetime import date
from pathlib import Path
from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parent.parent
JSON_PATH = ROOT / "oracle-bds-application-version-info.json"
MAIN_URL = "https://docs.oracle.com/en-us/iaas/Content/bigdata/overview.htm"
USER_AGENT = "Mozilla/5.0"
CURL_ARGS = ["-k", "-sL", "-A", USER_AGENT]

# 首次抓取（JSON 尚不存在）时使用的支持政策说明；之后沿用 JSON 里已有的人工维护版本。
DEFAULT_POLICY = {
    "source": MAIN_URL,
    "note": {
        "en": "Big Data Service ships software updates on a quarterly cadence (ODH component updates, CVE fixes, OS updates). A cluster is supported only while its BDS version is the latest release (N) or one of the two releases before it (N-1, N-2); Oracle publishes no fixed calendar end-of-support dates. Components are delivered as part of Oracle Distribution including Apache Hadoop (ODH).",
        "zh": "Big Data Service 按季度发布软件更新（ODH 组件更新、CVE 修复、OS 更新）。仅当集群的 BDS 版本为最新版本（N）或其之前的两个版本（N-1、N-2）时才获得支持；Oracle 不公布固定的支持截止日期。组件以 Oracle Distribution including Apache Hadoop（ODH）的形式交付。",
    },
}

# 不同 ODH 表格里同一组件写法不一致（大小写、"Apache Spark 3" 这类带主版本号的写法），统一成单一键。
_CANONICAL_COMPONENT_NAMES = {
    "Apache Zookeeper": "Apache ZooKeeper",
    "Apache Spark 3": "Apache Spark",
}

# BDS 支持 N / N-1 / N-2 三个版本（按发行版本表自上而下即新到旧的顺序）。
SUPPORT_WINDOW = ["N", "N-1", "N-2"]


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
    return re.sub(r"\s+", " ", t.replace("\xa0", " ")).strip()


def cell_text(cell):
    """单元格文本：去掉脚注上标（<sup>1</sup>），避免组件名变成 "Apache Ranger 1"。"""
    for sup in cell.find_all("sup"):
        sup.decompose()
    return clean_text(cell.get_text(" "))


def cell_lines(cell):
    """单元格里按 <p>/<br> 分行的多个值（如一个 BDS 版本同时提供多个 ODH 版本）。"""
    parts = [clean_text(p.get_text(" ")) for p in cell.find_all("p")]
    parts = [p for p in parts if p]
    if parts:
        return parts
    return [clean_text(s) for s in cell.get_text("\n").split("\n") if clean_text(s)]


def section_title(table):
    h = table.find_previous(["h2", "h3", "h4"])
    return clean_text(h.get_text()) if h else ""


def parse_bds_releases(table):
    """「Big Data Service Release and Update Versions」表：BDS 版本 → ODH / JDK / OS / Linux 版本。"""
    trs = table.find_all("tr")
    header = [cell_text(c) for c in trs[0].find_all(["th", "td"])]

    def idx(keyword):
        for i, h in enumerate(header):
            if keyword.lower() in h.lower():
                return i
        return -1

    i_rel, i_odh, i_jdk, i_os, i_linux = idx("Release"), idx("ODH"), idx("JDK"), idx("OS Version"), idx("Linux")
    rows = []
    for tr in trs[1:]:
        cells = tr.find_all(["th", "td"])
        if not cells:
            continue

        def get(i):
            return cell_text(cells[i]) if 0 <= i < len(cells) else None

        release = get(i_rel)
        if not release:
            continue
        rows.append({
            "release": release,
            "odhVersions": cell_lines(cells[i_odh]) if 0 <= i_odh < len(cells) else [],
            "jdk": get(i_jdk),
            "os": get(i_os),
            "linux": get(i_linux),
        })
    for i, row in enumerate(rows):
        row["supportStatus"] = SUPPORT_WINDOW[i] if i < len(SUPPORT_WINDOW) else None
    return rows


def split_paired(app, value):
    """把 "Apache Ranger and InfrSolr | 2.3.0 and 0.1.0" 这类成对写法拆成两个组件。"""
    names = [n.strip() for n in app.split(" and ")]
    vals = [v.strip() for v in value.split(" and ")] if value else []
    if len(names) > 1 and len(names) == len(vals):
        return list(zip(names, vals))
    return [(app, value)]


def parse_component_table(table, title):
    """解析 ODH 组件表。

    - "ODH 2.2.x Component Versions" 表头为 Component | ODH 2.2.0 | ODH 2.2.1 | …，每列是一个 ODH 版本；
    - "ODH 2.x Based on Apache Hadoop 3.3.3" / "ODH 1.x …" 表头为 Component | Version，整张表是一个版本线，
      版本线标签取自标题里的 "ODH 2.x" / "ODH 1.x"。
    返回 (columns, applications, line_info)。
    """
    trs = table.find_all("tr")
    header = [cell_text(c) for c in trs[0].find_all(["th", "td"])]
    if header[1:] == ["Version"]:
        m = re.match(r"(ODH \d+\.x)", title)
        if not m:
            return [], {}, {}
        columns = [m.group(1)]
        base = re.search(r"Apache Hadoop ([\d.]+)", title)
        line_info = {columns[0]: {"title": title, "hadoopBase": base.group(1) if base else None}}
    else:
        columns = header[1:]
        line_info = {c: {"title": title, "hadoopBase": None} for c in columns}

    applications = {}
    for tr in trs[1:]:
        cells = tr.find_all(["th", "td"])
        # 单单元格的行是分节标题（如 "Additional value added service"），跳过。
        if len(cells) < 2:
            continue
        app = cell_text(cells[0])
        if not app:
            continue
        for i, col in enumerate(columns):
            raw = cell_text(cells[i + 1]) if i + 1 < len(cells) else ""
            for name, val in split_paired(app, raw):
                name = _CANONICAL_COMPONENT_NAMES.get(name, name)
                applications.setdefault(name, {})[col] = None if val in ("", "-", "—") else val
    return columns, applications, line_info


def parse_footnotes(table):
    """表格之后、下一个标题/表格之前的 "1 Ranger 2.5.0 doesn't …" 这类脚注段落。"""
    notes = []
    for node in table.find_all_next(["p", "table", "h2", "h3", "h4"]):
        if node.name != "p":
            break
        if node.find_parent("table") is not None:
            continue
        m = re.match(r"^\d+\s+(.*)$", clean_text(node.get_text(" ")))
        if m:
            # get_text(" ") 会在链接与句号之间插入空格（"Configurations ."），收紧标点。
            notes.append(re.sub(r"\s+([.,;:])", r"\1", m.group(1)))
    return notes


def line_sort_key(label):
    """ODH 2.2.2 > ODH 2.2.1 > ODH 2.2.0 > ODH 2.x > ODH 1.x：同主版本下具体版本排在 .x 版本线之前。"""
    nums = [int(x) for x in re.findall(r"\d+", label)]
    return (nums[0], 1 if not label.endswith(".x") else 0, nums[1:])


def map_odh_build(build, releases):
    """把 BDS 表里的 ODH 构建号（如 "ODH 2.2.0.31"）映射到组件表的版本线（"ODH 2.2.0" 或 "ODH 2.x"）。"""
    nums = re.findall(r"\d+", build)
    if len(nums) >= 3 and f"ODH {'.'.join(nums[:3])}" in releases:
        return f"ODH {'.'.join(nums[:3])}"
    if nums and f"ODH {nums[0]}.x" in releases:
        return f"ODH {nums[0]}.x"
    return None


def merge_descriptions(existing, all_apps):
    return {app: existing[app] for app in sorted(all_apps) if app in existing}


def main():
    existing = load_json()
    soup = BeautifulSoup(curl(MAIN_URL), "html.parser")

    bds_releases = []
    releases, applications, release_info = [], {}, {}
    for table in soup.find_all("table"):
        trs = table.find_all("tr")
        if not trs:
            continue
        first = cell_text(trs[0].find(["th", "td"]))
        title = section_title(table)
        if first == "Big Data Service Release":
            bds_releases = parse_bds_releases(table)
        elif first == "Component" and "ODH" in title:
            footnotes = parse_footnotes(table)
            columns, apps, line_info = parse_component_table(table, title)
            for col in columns:
                if col not in releases:
                    releases.append(col)
                release_info[col] = dict(line_info[col], footnotes=footnotes, bdsReleases=[])
            for app, versions in apps.items():
                applications.setdefault(app, {}).update(versions)

    releases.sort(key=line_sort_key, reverse=True)
    for app in applications:
        applications[app] = {r: applications[app].get(r) for r in releases}
    for row in bds_releases:
        for build in row["odhVersions"]:
            line = map_odh_build(build, releases)
            if line and row["release"] not in release_info[line]["bdsReleases"]:
                release_info[line]["bdsReleases"].append(row["release"])

    print(f"[Oracle] BDS releases: {[r['release'] for r in bds_releases]}")
    print(f"[Oracle] ODH lines: {releases}")
    print(f"[Oracle] {len(applications)} components")

    missing = sorted(set(applications) - set(existing.get("applicationDescriptions", {})))
    if missing:
        print(f"[Oracle] 新组件缺描述（请补 {{en, zh}}）: {missing}")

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
        "bdsReleases": bds_releases or existing.get("bdsReleases", []),
    }
    save_json(data)
    print(f"[Oracle] Saved {JSON_PATH}")


if __name__ == "__main__":
    main()
