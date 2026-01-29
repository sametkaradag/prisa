function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappperformanceappid))) AS id,
      mobileappperformanceappid AS value
    FROM ${tableName}
    WHERE mobileappperformanceappid IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
