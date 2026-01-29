function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar239))) AS id,
      post_evar239 AS value
    FROM ${tableName}
    WHERE post_evar239 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
