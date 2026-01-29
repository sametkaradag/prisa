function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(geo_city))) AS id,
      geo_city AS value
    FROM ${tableName}
    WHERE geo_city IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
