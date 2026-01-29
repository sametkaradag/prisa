function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop63))) AS id,
      post_prop63 AS value
    FROM ${tableName}
    WHERE post_prop63 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
