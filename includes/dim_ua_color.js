function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(ua_color))) AS id,
      ua_color AS value
    FROM ${tableName}
    WHERE ua_color IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
