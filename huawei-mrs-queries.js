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

  // 组件表里的版本标签（如 "MRS 3.6.0-LTS.x"）对应的生命周期行：基础版本 + 其补丁版本，
  // 映射关系由 fetch 脚本写入 releaseInfo[release].lifecycleKeys。
  function getReleaseLifecycle(data, release) {
    const info = data.releaseInfo[release];
    const keys = (info && info.lifecycleKeys) || [];
    return (data.lifecycle || []).filter(function (row) {
      return keys.indexOf(row.version) !== -1;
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

  const HuaweiMrsQueries = {
    getReleases: getReleases,
    getAppNames: getAppNames,
    getReleaseRow: getReleaseRow,
    getReleaseInfo: getReleaseInfo,
    getReleaseLifecycle: getReleaseLifecycle,
    getAppHistory: getAppHistory,
    getDistinctVersions: getDistinctVersions,
    findReleasesByVersion: findReleasesByVersion,
    compareReleases: compareReleases,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = HuaweiMrsQueries;
  } else {
    root.HuaweiMrsQueries = HuaweiMrsQueries;
  }
})(typeof window !== 'undefined' ? window : globalThis);
