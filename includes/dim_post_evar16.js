function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar16))) AS id,
      post_evar16 AS value
    FROM ${tableName}
    WHERE post_evar16 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
