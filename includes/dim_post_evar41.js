function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar41))) AS id,
      post_evar41 AS value
    FROM ${tableName}
    WHERE post_evar41 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
