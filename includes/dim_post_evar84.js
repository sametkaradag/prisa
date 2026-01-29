function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar84))) AS id,
      post_evar84 AS value
    FROM ${tableName}
    WHERE post_evar84 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
