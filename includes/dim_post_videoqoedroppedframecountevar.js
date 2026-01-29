function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videoqoedroppedframecountevar))) AS id,
      post_videoqoedroppedframecountevar AS value
    FROM ${tableName}
    WHERE post_videoqoedroppedframecountevar IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
