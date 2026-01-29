function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop15))) AS id,
      post_prop15 AS value
    FROM ${tableName}
    WHERE post_prop15 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
