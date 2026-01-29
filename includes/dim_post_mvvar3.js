function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mvvar3))) AS id,
      post_mvvar3 AS value
    FROM ${tableName}
    WHERE post_mvvar3 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
