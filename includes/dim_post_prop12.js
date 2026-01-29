function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop12))) AS id,
      post_prop12 AS value
    FROM ${tableName}
    WHERE post_prop12 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
