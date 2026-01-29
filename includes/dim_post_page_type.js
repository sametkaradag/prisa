function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_page_type))) AS id,
      post_page_type AS value
    FROM ${tableName}
    WHERE post_page_type IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
