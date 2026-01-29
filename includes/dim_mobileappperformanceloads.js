function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappperformanceloads))) AS id,
      mobileappperformanceloads AS value
    FROM ${tableName}
    WHERE mobileappperformanceloads IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
