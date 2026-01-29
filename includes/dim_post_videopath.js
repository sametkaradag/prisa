function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videopath))) AS id,
      post_videopath AS value
    FROM ${tableName}
    WHERE post_videopath IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
