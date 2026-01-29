function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar237))) AS id,
      post_evar237 AS value
    FROM ${tableName}
    WHERE post_evar237 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
