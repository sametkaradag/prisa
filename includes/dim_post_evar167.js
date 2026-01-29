function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar167))) AS id,
      post_evar167 AS value
    FROM ${tableName}
    WHERE post_evar167 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
