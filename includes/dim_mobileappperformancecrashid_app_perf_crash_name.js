function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappperformancecrashid.app-perf-crash-name))) AS id,
      mobileappperformancecrashid.app-perf-crash-name AS value
    FROM ${tableName}
    WHERE mobileappperformancecrashid.app-perf-crash-name IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
