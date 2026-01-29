function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar131))) AS id,
      post_evar131 AS value
    FROM ${tableName}
    WHERE post_evar131 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
