function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobiledayssincelastuse))) AS id,
      post_mobiledayssincelastuse AS value
    FROM ${tableName}
    WHERE post_mobiledayssincelastuse IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
