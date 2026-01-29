function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialpostviews))) AS id,
      post_socialpostviews AS value
    FROM ${tableName}
    WHERE post_socialpostviews IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
