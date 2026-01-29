function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mvvar1))) AS id,
      post_mvvar1 AS value
    FROM ${tableName}
    WHERE post_mvvar1 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
