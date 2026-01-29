function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar243))) AS id,
      post_evar243 AS value
    FROM ${tableName}
    WHERE post_evar243 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
