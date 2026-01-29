function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar234))) AS id,
      post_evar234 AS value
    FROM ${tableName}
    WHERE post_evar234 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
