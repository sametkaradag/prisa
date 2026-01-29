function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar246))) AS id,
      post_evar246 AS value
    FROM ${tableName}
    WHERE post_evar246 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
