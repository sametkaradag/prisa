function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_hier4))) AS id,
      post_hier4 AS value
    FROM ${tableName}
    WHERE post_hier4 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
