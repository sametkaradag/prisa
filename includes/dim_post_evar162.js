function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar162))) AS id,
      post_evar162 AS value
    FROM ${tableName}
    WHERE post_evar162 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
