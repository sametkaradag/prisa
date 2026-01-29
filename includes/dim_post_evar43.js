function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar43))) AS id,
      post_evar43 AS value
    FROM ${tableName}
    WHERE post_evar43 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
