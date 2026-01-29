function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videoqoebuffertimeevar))) AS id,
      post_videoqoebuffertimeevar AS value
    FROM ${tableName}
    WHERE post_videoqoebuffertimeevar IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
