function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop11))) AS id,
      post_prop11 AS value
    FROM ${tableName}
    WHERE post_prop11 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
