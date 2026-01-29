function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar224))) AS id,
      post_evar224 AS value
    FROM ${tableName}
    WHERE post_evar224 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
