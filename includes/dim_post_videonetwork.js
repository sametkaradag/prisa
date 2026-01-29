function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videonetwork))) AS id,
      post_videonetwork AS value
    FROM ${tableName}
    WHERE post_videonetwork IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
