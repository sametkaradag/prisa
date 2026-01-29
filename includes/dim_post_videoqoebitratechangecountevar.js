function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videoqoebitratechangecountevar))) AS id,
      post_videoqoebitratechangecountevar AS value
    FROM ${tableName}
    WHERE post_videoqoebitratechangecountevar IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
