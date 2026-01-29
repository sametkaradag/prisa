function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar50))) AS id,
      post_evar50 AS value
    FROM ${tableName}
    WHERE post_evar50 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
