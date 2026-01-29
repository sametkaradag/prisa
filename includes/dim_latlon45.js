function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(latlon45))) AS id,
      latlon45 AS value
    FROM ${tableName}
    WHERE latlon45 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
