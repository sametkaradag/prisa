function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar197))) AS id,
      post_evar197 AS value
    FROM ${tableName}
    WHERE post_evar197 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
