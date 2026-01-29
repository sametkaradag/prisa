function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_keywords))) AS id,
      post_keywords AS value
    FROM ${tableName}
    WHERE post_keywords IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
