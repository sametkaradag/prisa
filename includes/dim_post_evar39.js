function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar39))) AS id,
      post_evar39 AS value
    FROM ${tableName}
    WHERE post_evar39 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
