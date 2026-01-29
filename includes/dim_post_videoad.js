function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videoad))) AS id,
      post_videoad AS value
    FROM ${tableName}
    WHERE post_videoad IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
