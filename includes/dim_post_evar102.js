function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar102))) AS id,
      post_evar102 AS value
    FROM ${tableName}
    WHERE post_evar102 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
