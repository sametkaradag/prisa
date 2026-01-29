function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar178))) AS id,
      post_evar178 AS value
    FROM ${tableName}
    WHERE post_evar178 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
