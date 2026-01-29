function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop64))) AS id,
      post_prop64 AS value
    FROM ${tableName}
    WHERE post_prop64 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
