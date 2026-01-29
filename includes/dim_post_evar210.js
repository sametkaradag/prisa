function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar210))) AS id,
      post_evar210 AS value
    FROM ${tableName}
    WHERE post_evar210 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
