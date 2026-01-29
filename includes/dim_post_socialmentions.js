function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialmentions))) AS id,
      post_socialmentions AS value
    FROM ${tableName}
    WHERE post_socialmentions IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
