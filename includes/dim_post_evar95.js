function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar95))) AS id,
      post_evar95 AS value
    FROM ${tableName}
    WHERE post_evar95 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
