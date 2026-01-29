function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_hier5))) AS id,
      post_hier5 AS value
    FROM ${tableName}
    WHERE post_hier5 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
