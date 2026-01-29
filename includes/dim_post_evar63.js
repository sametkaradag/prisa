function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar63))) AS id,
      post_evar63 AS value
    FROM ${tableName}
    WHERE post_evar63 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
