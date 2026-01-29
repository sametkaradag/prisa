function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop13))) AS id,
      post_prop13 AS value
    FROM ${tableName}
    WHERE post_prop13 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
