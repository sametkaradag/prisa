function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videofeedtype))) AS id,
      post_videofeedtype AS value
    FROM ${tableName}
    WHERE post_videofeedtype IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
