function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videochapter))) AS id,
      post_videochapter AS value
    FROM ${tableName}
    WHERE post_videochapter IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
