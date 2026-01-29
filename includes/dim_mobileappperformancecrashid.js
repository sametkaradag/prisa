function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappperformancecrashid))) AS id,
      mobileappperformancecrashid AS value
    FROM ${tableName}
    WHERE mobileappperformancecrashid IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
