function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar145))) AS id,
      post_evar145 AS value
    FROM ${tableName}
    WHERE post_evar145 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
