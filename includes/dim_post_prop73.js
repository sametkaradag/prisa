function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop73))) AS id,
      post_prop73 AS value
    FROM ${tableName}
    WHERE post_prop73 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
