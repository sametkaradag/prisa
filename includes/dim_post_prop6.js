function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop6))) AS id,
      post_prop6 AS value
    FROM ${tableName}
    WHERE post_prop6 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
