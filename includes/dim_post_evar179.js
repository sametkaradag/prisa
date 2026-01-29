function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar179))) AS id,
      post_evar179 AS value
    FROM ${tableName}
    WHERE post_evar179 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
