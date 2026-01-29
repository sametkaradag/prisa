function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar106))) AS id,
      post_evar106 AS value
    FROM ${tableName}
    WHERE post_evar106 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
