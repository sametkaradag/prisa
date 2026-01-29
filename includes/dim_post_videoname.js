function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videoname))) AS id,
      post_videoname AS value
    FROM ${tableName}
    WHERE post_videoname IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
