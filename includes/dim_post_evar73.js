function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar73))) AS id,
      post_evar73 AS value
    FROM ${tableName}
    WHERE post_evar73 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
