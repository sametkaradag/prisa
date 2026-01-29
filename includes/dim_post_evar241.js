function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar241))) AS id,
      post_evar241 AS value
    FROM ${tableName}
    WHERE post_evar241 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
