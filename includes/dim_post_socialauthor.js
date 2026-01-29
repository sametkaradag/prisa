function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialauthor))) AS id,
      post_socialauthor AS value
    FROM ${tableName}
    WHERE post_socialauthor IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
