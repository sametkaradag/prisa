function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(geo_country))) AS id,
      geo_country AS value
    FROM ${tableName}
    WHERE geo_country IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
