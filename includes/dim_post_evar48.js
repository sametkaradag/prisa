function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar48))) AS id,
      post_evar48 AS value
    FROM ${tableName}
    WHERE post_evar48 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
