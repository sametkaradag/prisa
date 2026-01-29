function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar111))) AS id,
      post_evar111 AS value
    FROM ${tableName}
    WHERE post_evar111 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
