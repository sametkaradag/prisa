function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar56))) AS id,
      post_evar56 AS value
    FROM ${tableName}
    WHERE post_evar56 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
