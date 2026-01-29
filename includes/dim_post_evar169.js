function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar169))) AS id,
      post_evar169 AS value
    FROM ${tableName}
    WHERE post_evar169 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
