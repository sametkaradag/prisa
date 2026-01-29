function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar142))) AS id,
      post_evar142 AS value
    FROM ${tableName}
    WHERE post_evar142 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
