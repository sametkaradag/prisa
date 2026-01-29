function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar231))) AS id,
      post_evar231 AS value
    FROM ${tableName}
    WHERE post_evar231 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
