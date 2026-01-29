function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_clickmaplink))) AS id,
      post_clickmaplink AS value
    FROM ${tableName}
    WHERE post_clickmaplink IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
