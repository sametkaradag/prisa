function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop2))) AS id,
      post_prop2 AS value
    FROM ${tableName}
    WHERE post_prop2 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
