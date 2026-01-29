function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar233))) AS id,
      post_evar233 AS value
    FROM ${tableName}
    WHERE post_evar233 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
