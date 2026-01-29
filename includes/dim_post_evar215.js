function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar215))) AS id,
      post_evar215 AS value
    FROM ${tableName}
    WHERE post_evar215 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
