function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_hier1))) AS id,
      post_hier1 AS value
    FROM ${tableName}
    WHERE post_hier1 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
