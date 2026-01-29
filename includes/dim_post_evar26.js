function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar26))) AS id,
      post_evar26 AS value
    FROM ${tableName}
    WHERE post_evar26 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
