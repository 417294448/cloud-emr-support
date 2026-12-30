const assert = require('assert');
const path = require('path');
const fs = require('fs');
const q = require(path.join(__dirname, '..', 'oracle-bds-queries.js'));

const sampleData = {
  releases: ['ODH 2.2.1', 'ODH 2.x', 'ODH 1.x'],
  releaseInfo: {
    'ODH 2.2.1': { hadoopBase: null, footnotes: [], bdsReleases: ['3.3.0'] },
    'ODH 2.x': { hadoopBase: '3.3.3', footnotes: [], bdsReleases: ['3.1.0', '3.0.28'] },
    'ODH 1.x': { hadoopBase: '3.1', footnotes: [], bdsReleases: [] },
  },
  applications: {
    'Apache Spark': { 'ODH 2.2.1': '3.5.6', 'ODH 2.x': '3.2.1', 'ODH 1.x': '3.0.2' },
    'ORAAH': { 'ODH 2.2.1': null, 'ODH 2.x': 'included', 'ODH 1.x': 'included' },
  },
  bdsReleases: [
    { release: '3.3.0', odhVersions: ['ODH 2.2.1'], supportStatus: 'N' },
    { release: '3.1.0', odhVersions: ['ODH 2.1.0.22'], supportStatus: 'N-1' },
    { release: '3.0.28', odhVersions: ['ODH 2.0.9.41', 'ODH 1.1.13.21'], supportStatus: 'N-2' },
  ],
};

assert.deepStrictEqual(q.getReleases(sampleData), ['ODH 2.2.1', 'ODH 2.x', 'ODH 1.x'], 'getReleases failed');
assert.deepStrictEqual(q.getAppNames(sampleData), ['Apache Spark', 'ORAAH'], 'getAppNames failed');
assert.deepStrictEqual(
  q.getReleaseRow(sampleData, 'ODH 2.2.1'),
  [['Apache Spark', '3.5.6'], ['ORAAH', null]],
  'getReleaseRow failed'
);
assert.strictEqual(q.getReleaseInfo(sampleData, 'ODH 2.x').hadoopBase, '3.3.3', 'getReleaseInfo failed');

// getBdsReleasesForLine: 按 BDS 发行版本表原顺序返回；无映射时为空数组
assert.deepStrictEqual(
  q.getBdsReleasesForLine(sampleData, 'ODH 2.x').map(function (r) { return r.release; }),
  ['3.1.0', '3.0.28'],
  'getBdsReleasesForLine failed'
);
assert.deepStrictEqual(q.getBdsReleasesForLine(sampleData, 'ODH 1.x'), [], 'getBdsReleasesForLine (none) failed');
assert.strictEqual(q.getBdsReleases(sampleData).length, 3, 'getBdsReleases failed');

assert.deepStrictEqual(
  q.getAppHistory(sampleData, 'Apache Spark'),
  [['ODH 2.2.1', '3.5.6'], ['ODH 2.x', '3.2.1'], ['ODH 1.x', '3.0.2']],
  'getAppHistory failed'
);
assert.deepStrictEqual(q.getDistinctVersions(sampleData, 'ORAAH'), ['included'], 'getDistinctVersions failed');
assert.deepStrictEqual(q.findReleasesByVersion(sampleData, 'ORAAH', 'included'), ['ODH 2.x', 'ODH 1.x'], 'findReleasesByVersion failed');
assert.deepStrictEqual(q.findReleasesByVersion(sampleData, 'ORAAH', 'nope'), [], 'findReleasesByVersion (no match) failed');

const compared = q.compareReleases(sampleData, ['ODH 2.2.1', 'ODH 1.x']);
assert.deepStrictEqual(compared.headers, ['Application', 'ODH 2.2.1', 'ODH 1.x'], 'compareReleases headers failed');
assert.deepStrictEqual(compared.rows, [['Apache Spark', '3.5.6', '3.0.2'], ['ORAAH', null, 'included']], 'compareReleases rows failed');

// ---- 真实 JSON 的防御性不变量 ----
const realData = JSON.parse(
  fs.readFileSync(path.join(__dirname, '..', 'oracle-bds-application-version-info.json'), 'utf-8')
);

assert.ok(realData.releases.length > 0, 'releases should not be empty');
realData.releases.forEach(function (r) {
  const info = realData.releaseInfo[r];
  assert.ok(info, `releaseInfo missing for ${r}`);
  assert.ok(Array.isArray(info.bdsReleases), `releaseInfo[${r}].bdsReleases should be an array`);
  assert.ok(Array.isArray(info.footnotes), `releaseInfo[${r}].footnotes should be an array`);
});

// odhVersions 必须是数组：视图层对其调用 .join()（与 GCP osImages 是字符串的情况相反）。
realData.bdsReleases.forEach(function (row) {
  assert.ok(Array.isArray(row.odhVersions), `bdsReleases[${row.release}].odhVersions should be an array`);
});
// N / N-1 / N-2 只能落在 BDS 表的前三行。
assert.deepStrictEqual(
  realData.bdsReleases.slice(0, 3).map(function (r) { return r.supportStatus; }),
  ['N', 'N-1', 'N-2'],
  'first three BDS releases should be N / N-1 / N-2'
);
realData.bdsReleases.slice(3).forEach(function (row) {
  assert.strictEqual(row.supportStatus, null, `bdsReleases[${row.release}] should be outside the N-2 window`);
});

// 组件名不得残留脚注上标数字（"Apache Ranger 1"）或带主版本号的写法（"Apache Spark 3"），
// 也不得出现未拆分的成对写法（"Apache Ranger and InfrSolr"）或大小写重复（"Apache Zookeeper"）。
Object.keys(realData.applications).forEach(function (app) {
  assert.ok(!/\s\d+$/.test(app), `application key "${app}" still carries a footnote/major-version suffix`);
  assert.ok(!/ and /.test(app), `application key "${app}" should be split into separate components`);
});
assert.strictEqual(realData.applications['Apache Zookeeper'], undefined, '"Apache Zookeeper" should be normalized');

console.log('All oracle-bds-queries assertions passed (incl. real-JSON invariants).');
