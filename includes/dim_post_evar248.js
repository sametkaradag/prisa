function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar248))) AS id,
      post_evar248 AS value
    FROM ${tableName}
    WHERE post_evar248 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
