function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar121))) AS id,
      post_evar121 AS value
    FROM ${tableName}
    WHERE post_evar121 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
