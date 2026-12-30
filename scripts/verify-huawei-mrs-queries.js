const assert = require('assert');
const path = require('path');
const fs = require('fs');
const q = require(path.join(__dirname, '..', 'huawei-mrs-queries.js'));

const sampleData = {
  releases: ['MRS 3.6.0-LTS.x', 'MRS 3.5.0-LTS.x', 'MRS 3.0.5'],
  releaseInfo: {
    'MRS 3.6.0-LTS.x': { catalog: 'current', lifecycleKeys: ['MRS 3.6.0-LTS', 'MRS 3.6.0-LTS.1'] },
    'MRS 3.5.0-LTS.x': { catalog: 'current', lifecycleKeys: [] },
    'MRS 3.0.5': { catalog: 'offline', lifecycleKeys: ['MRS 3.0.x'] },
  },
  applications: {
    'Flink': { 'MRS 3.6.0-LTS.x': '1.20.0', 'MRS 3.5.0-LTS.x': '1.17.1', 'MRS 3.0.5': '1.10.0' },
    'Doris': { 'MRS 3.6.0-LTS.x': '2.1.7', 'MRS 3.5.0-LTS.x': '2.0.13', 'MRS 3.0.5': null },
  },
  lifecycle: [
    { version: 'MRS 3.0.x', track: 'Normal', status: 'EOS', releaseDate: '2020-09-28' },
    { version: 'MRS 3.6.0-LTS', track: 'LTS', status: 'Released', releaseDate: '2025-10-30' },
    { version: 'MRS 3.6.0-LTS.1', track: 'LTS', status: 'Released', releaseDate: '2026-05-30' },
  ],
};

assert.deepStrictEqual(q.getReleases(sampleData), ['MRS 3.6.0-LTS.x', 'MRS 3.5.0-LTS.x', 'MRS 3.0.5'], 'getReleases failed');
assert.deepStrictEqual(q.getAppNames(sampleData), ['Doris', 'Flink'], 'getAppNames failed');
assert.deepStrictEqual(
  q.getReleaseRow(sampleData, 'MRS 3.0.5'),
  [['Doris', null], ['Flink', '1.10.0']],
  'getReleaseRow failed'
);
assert.deepStrictEqual(q.getReleaseInfo(sampleData, 'MRS 3.0.5').catalog, 'offline', 'getReleaseInfo failed');

// getReleaseLifecycle: 基础版本 + 补丁版本两行；无映射时返回空数组
assert.deepStrictEqual(
  q.getReleaseLifecycle(sampleData, 'MRS 3.6.0-LTS.x').map(function (r) { return r.version; }),
  ['MRS 3.6.0-LTS', 'MRS 3.6.0-LTS.1'],
  'getReleaseLifecycle failed'
);
assert.deepStrictEqual(q.getReleaseLifecycle(sampleData, 'MRS 3.5.0-LTS.x'), [], 'getReleaseLifecycle (none) failed');

assert.deepStrictEqual(
  q.getAppHistory(sampleData, 'Flink'),
  [['MRS 3.6.0-LTS.x', '1.20.0'], ['MRS 3.5.0-LTS.x', '1.17.1'], ['MRS 3.0.5', '1.10.0']],
  'getAppHistory failed'
);
assert.deepStrictEqual(q.getDistinctVersions(sampleData, 'Doris'), ['2.1.7', '2.0.13'], 'getDistinctVersions failed');
assert.deepStrictEqual(q.findReleasesByVersion(sampleData, 'Flink', '1.17.1'), ['MRS 3.5.0-LTS.x'], 'findReleasesByVersion failed');
assert.deepStrictEqual(q.findReleasesByVersion(sampleData, 'Flink', '9.9.9'), [], 'findReleasesByVersion (no match) failed');

const compared = q.compareReleases(sampleData, ['MRS 3.6.0-LTS.x', 'MRS 3.0.5']);
assert.deepStrictEqual(compared.headers, ['Application', 'MRS 3.6.0-LTS.x', 'MRS 3.0.5'], 'compareReleases headers failed');
assert.deepStrictEqual(compared.rows, [['Doris', '2.1.7', null], ['Flink', '1.20.0', '1.10.0']], 'compareReleases rows failed');

// ---- 真实 JSON 的防御性不变量 ----
const realData = JSON.parse(
  fs.readFileSync(path.join(__dirname, '..', 'huawei-mrs-application-version-info.json'), 'utf-8')
);

assert.ok(realData.releases.length > 0, 'releases should not be empty');
realData.releases.forEach(function (r) {
  const info = realData.releaseInfo[r];
  assert.ok(info, `releaseInfo missing for ${r}`);
  assert.ok(['current', 'offline'].indexOf(info.catalog) !== -1, `releaseInfo[${r}].catalog must be current/offline`);
  // lifecycleKeys 必须是数组，视图层按数组过滤；且每个 key 都要能在 lifecycle 表里找到。
  assert.ok(Array.isArray(info.lifecycleKeys), `releaseInfo[${r}].lifecycleKeys should be an array`);
  info.lifecycleKeys.forEach(function (k) {
    assert.ok(realData.lifecycle.some(function (row) { return row.version === k; }), `lifecycle row "${k}" not found`);
  });
});

// 组件名不得残留中文括注（如 "Hudi（包含在Spark中）"），Yarn/YARN 只能有一行。
Object.keys(realData.applications).forEach(function (app) {
  assert.ok(!/[（(]/.test(app), `application key "${app}" still carries a parenthetical note`);
});
assert.strictEqual(realData.applications.Yarn, undefined, '"Yarn" should be normalized into "YARN"');

// 生命周期日期统一为 ISO 8601；状态值不得残留中文（前端按 i18n 翻译 "Released"）。
realData.lifecycle.forEach(function (row) {
  ['releaseDate', 'eom', 'eofs', 'eos'].forEach(function (k) {
    assert.ok(row[k] === null || /^\d{4}-\d{2}-\d{2}$/.test(row[k]), `lifecycle ${row.version}.${k} is not ISO: ${row[k]}`);
  });
  assert.ok(!/[一-鿿]/.test(row.status || ''), `lifecycle ${row.version}.status should not be Chinese: ${row.status}`);
  assert.strictEqual(typeof row.openToAll, 'boolean', `lifecycle ${row.version}.openToAll should be boolean`);
});

console.log('All huawei-mrs-queries assertions passed (incl. real-JSON invariants).');
