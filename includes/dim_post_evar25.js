function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar25))) AS id,
      post_evar25 AS value
    FROM ${tableName}
    WHERE post_evar25 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
