function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar214))) AS id,
      post_evar214 AS value
    FROM ${tableName}
    WHERE post_evar214 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
