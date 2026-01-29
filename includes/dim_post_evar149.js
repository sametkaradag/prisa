function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar149))) AS id,
      post_evar149 AS value
    FROM ${tableName}
    WHERE post_evar149 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
