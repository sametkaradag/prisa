function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videolength))) AS id,
      post_videolength AS value
    FROM ${tableName}
    WHERE post_videolength IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
