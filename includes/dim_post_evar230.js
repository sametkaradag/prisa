function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar230))) AS id,
      post_evar230 AS value
    FROM ${tableName}
    WHERE post_evar230 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
