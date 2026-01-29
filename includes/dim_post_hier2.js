function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_hier2))) AS id,
      post_hier2 AS value
    FROM ${tableName}
    WHERE post_hier2 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
