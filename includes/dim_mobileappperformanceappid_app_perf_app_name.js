function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappperformanceappid.app-perf-app-name))) AS id,
      mobileappperformanceappid.app-perf-app-name AS value
    FROM ${tableName}
    WHERE mobileappperformanceappid.app-perf-app-name IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
