function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar160))) AS id,
      post_evar160 AS value
    FROM ${tableName}
    WHERE post_evar160 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
