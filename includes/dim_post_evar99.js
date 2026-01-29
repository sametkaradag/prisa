function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar99))) AS id,
      post_evar99 AS value
    FROM ${tableName}
    WHERE post_evar99 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
