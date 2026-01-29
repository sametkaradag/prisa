function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop45))) AS id,
      post_prop45 AS value
    FROM ${tableName}
    WHERE post_prop45 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
