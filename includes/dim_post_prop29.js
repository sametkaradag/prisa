function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop29))) AS id,
      post_prop29 AS value
    FROM ${tableName}
    WHERE post_prop29 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
