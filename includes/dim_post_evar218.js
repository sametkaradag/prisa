function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar218))) AS id,
      post_evar218 AS value
    FROM ${tableName}
    WHERE post_evar218 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
