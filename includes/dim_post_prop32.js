function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop32))) AS id,
      post_prop32 AS value
    FROM ${tableName}
    WHERE post_prop32 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
