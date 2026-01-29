function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar168))) AS id,
      post_evar168 AS value
    FROM ${tableName}
    WHERE post_evar168 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
