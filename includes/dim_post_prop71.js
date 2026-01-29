function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop71))) AS id,
      post_prop71 AS value
    FROM ${tableName}
    WHERE post_prop71 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
