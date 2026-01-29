function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop54))) AS id,
      post_prop54 AS value
    FROM ${tableName}
    WHERE post_prop54 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
