(function (root) {
  function getReleases(data) {
    return data.releases.slice();
  }

  function getAppNames(data) {
    return Object.keys(data.applications).sort();
  }

  function getReleaseRow(data, release) {
    return getAppNames(data).map(function (app) {
      return [app, data.applications[app][release]];
    });
  }

  function getReleaseInfo(data, release) {
    return data.releaseInfo[release];
  }

  function getBdsReleases(data) {
    return (data.bdsReleases || []).slice();
  }

  // 搭载某个 ODH 版本线（如 "ODH 2.x"）的 BDS 版本行，映射关系由 fetch 脚本写入
  // releaseInfo[release].bdsReleases，保持 BDS 发行版本表的原始顺序（新版本在前）。
  function getBdsReleasesForLine(data, release) {
    const info = data.releaseInfo[release];
    const names = (info && info.bdsReleases) || [];
    return getBdsReleases(data).filter(function (row) {
      return names.indexOf(row.release) !== -1;
    });
  }

  function getAppHistory(data, app) {
    return data.releases.map(function (release) {
      return [release, data.applications[app][release]];
    });
  }

  function getDistinctVersions(data, app) {
    const versions = [];
    data.releases.forEach(function (release) {
      const v = data.applications[app][release];
      if (v && versions.indexOf(v) === -1) versions.push(v);
    });
    return versions;
  }

  function findReleasesByVersion(data, app, version) {
    return data.releases.filter(function (release) {
      return data.applications[app][release] === version;
    });
  }

  function compareReleases(data, releases) {
    const apps = getAppNames(data);
    const headers = ['Application'].concat(releases);
    const rows = apps.map(function (app) {
      const row = [app];
      releases.forEach(function (release) {
        row.push(data.applications[app][release]);
      });
      return row;
    });
    return { headers: headers, rows: rows };
  }

  const OracleBdsQueries = {
    getReleases: getReleases,
    getAppNames: getAppNames,
    getReleaseRow: getReleaseRow,
    getReleaseInfo: getReleaseInfo,
    getBdsReleases: getBdsReleases,
    getBdsReleasesForLine: getBdsReleasesForLine,
    getAppHistory: getAppHistory,
    getDistinctVersions: getDistinctVersions,
    findReleasesByVersion: findReleasesByVersion,
    compareReleases: compareReleases,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = OracleBdsQueries;
  } else {
    root.OracleBdsQueries = OracleBdsQueries;
  }
})(typeof window !== 'undefined' ? window : globalThis);
