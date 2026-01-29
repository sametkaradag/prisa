function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videocontenttype))) AS id,
      post_videocontenttype AS value
    FROM ${tableName}
    WHERE post_videocontenttype IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
