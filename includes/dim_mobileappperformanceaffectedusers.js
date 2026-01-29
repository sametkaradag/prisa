function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappperformanceaffectedusers))) AS id,
      mobileappperformanceaffectedusers AS value
    FROM ${tableName}
    WHERE mobileappperformanceaffectedusers IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
