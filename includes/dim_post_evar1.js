function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar1))) AS id,
      post_evar1 AS value
    FROM ${tableName}
    WHERE post_evar1 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
