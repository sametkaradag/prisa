function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videoshow))) AS id,
      post_videoshow AS value
    FROM ${tableName}
    WHERE post_videoshow IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
