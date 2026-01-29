function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar53))) AS id,
      post_evar53 AS value
    FROM ${tableName}
    WHERE post_evar53 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
