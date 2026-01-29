function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_hier3))) AS id,
      post_hier3 AS value
    FROM ${tableName}
    WHERE post_hier3 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
