function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(ua_pixels))) AS id,
      ua_pixels AS value
    FROM ${tableName}
    WHERE ua_pixels IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
