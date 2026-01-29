function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar198))) AS id,
      post_evar198 AS value
    FROM ${tableName}
    WHERE post_evar198 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
