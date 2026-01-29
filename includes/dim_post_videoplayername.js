function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videoplayername))) AS id,
      post_videoplayername AS value
    FROM ${tableName}
    WHERE post_videoplayername IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
