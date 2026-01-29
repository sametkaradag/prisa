function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_cookies))) AS id,
      post_cookies AS value
    FROM ${tableName}
    WHERE post_cookies IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
