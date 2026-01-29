function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar64))) AS id,
      post_evar64 AS value
    FROM ${tableName}
    WHERE post_evar64 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
