function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar44))) AS id,
      post_evar44 AS value
    FROM ${tableName}
    WHERE post_evar44 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
