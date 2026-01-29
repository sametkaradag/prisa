function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar129))) AS id,
      post_evar129 AS value
    FROM ${tableName}
    WHERE post_evar129 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
