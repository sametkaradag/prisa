function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar74))) AS id,
      post_evar74 AS value
    FROM ${tableName}
    WHERE post_evar74 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
