function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappperformancecrashes))) AS id,
      mobileappperformancecrashes AS value
    FROM ${tableName}
    WHERE mobileappperformancecrashes IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
