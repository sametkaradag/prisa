function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(latlon23))) AS id,
      latlon23 AS value
    FROM ${tableName}
    WHERE latlon23 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
