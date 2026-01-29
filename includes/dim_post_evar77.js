function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar77))) AS id,
      post_evar77 AS value
    FROM ${tableName}
    WHERE post_evar77 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
