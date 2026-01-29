function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_page_url))) AS id,
      post_page_url AS value
    FROM ${tableName}
    WHERE post_page_url IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
