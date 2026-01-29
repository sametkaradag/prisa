function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar204))) AS id,
      post_evar204 AS value
    FROM ${tableName}
    WHERE post_evar204 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
