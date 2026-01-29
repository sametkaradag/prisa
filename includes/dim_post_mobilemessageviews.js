function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobilemessageviews))) AS id,
      post_mobilemessageviews AS value
    FROM ${tableName}
    WHERE post_mobilemessageviews IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
