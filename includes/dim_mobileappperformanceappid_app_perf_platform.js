function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappperformanceappid.app-perf-platform))) AS id,
      mobileappperformanceappid.app-perf-platform AS value
    FROM ${tableName}
    WHERE mobileappperformanceappid.app-perf-platform IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
