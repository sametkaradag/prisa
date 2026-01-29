function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar186))) AS id,
      post_evar186 AS value
    FROM ${tableName}
    WHERE post_evar186 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
