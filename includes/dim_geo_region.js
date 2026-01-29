function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(geo_region))) AS id,
      geo_region AS value
    FROM ${tableName}
    WHERE geo_region IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
