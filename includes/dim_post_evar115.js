function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar115))) AS id,
      post_evar115 AS value
    FROM ${tableName}
    WHERE post_evar115 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
