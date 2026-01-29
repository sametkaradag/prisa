function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_video))) AS id,
      post_video AS value
    FROM ${tableName}
    WHERE post_video IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
