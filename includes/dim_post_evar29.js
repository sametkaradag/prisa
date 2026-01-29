function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar29))) AS id,
      post_evar29 AS value
    FROM ${tableName}
    WHERE post_evar29 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
