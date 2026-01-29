function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videoqoeerrorcountevar))) AS id,
      post_videoqoeerrorcountevar AS value
    FROM ${tableName}
    WHERE post_videoqoeerrorcountevar IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
