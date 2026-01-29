function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videoqoebuffercountevar))) AS id,
      post_videoqoebuffercountevar AS value
    FROM ${tableName}
    WHERE post_videoqoebuffercountevar IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
