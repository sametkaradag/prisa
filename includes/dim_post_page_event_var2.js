function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_page_event_var2))) AS id,
      post_page_event_var2 AS value
    FROM ${tableName}
    WHERE post_page_event_var2 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
