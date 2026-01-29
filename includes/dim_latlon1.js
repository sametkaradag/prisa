function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(latlon1))) AS id,
      latlon1 AS value
    FROM ${tableName}
    WHERE latlon1 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
