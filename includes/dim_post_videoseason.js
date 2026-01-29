function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videoseason))) AS id,
      post_videoseason AS value
    FROM ${tableName}
    WHERE post_videoseason IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
