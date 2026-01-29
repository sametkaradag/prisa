function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar90))) AS id,
      post_evar90 AS value
    FROM ${tableName}
    WHERE post_evar90 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
