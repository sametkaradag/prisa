function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videoauthorized))) AS id,
      post_videoauthorized AS value
    FROM ${tableName}
    WHERE post_videoauthorized IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
