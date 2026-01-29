function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videoqoebitrateaverageevar))) AS id,
      post_videoqoebitrateaverageevar AS value
    FROM ${tableName}
    WHERE post_videoqoebitrateaverageevar IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
