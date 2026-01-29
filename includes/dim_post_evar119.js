function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar119))) AS id,
      post_evar119 AS value
    FROM ${tableName}
    WHERE post_evar119 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
