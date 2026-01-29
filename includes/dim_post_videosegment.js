function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videosegment))) AS id,
      post_videosegment AS value
    FROM ${tableName}
    WHERE post_videosegment IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
