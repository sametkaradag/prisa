function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar86))) AS id,
      post_evar86 AS value
    FROM ${tableName}
    WHERE post_evar86 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
