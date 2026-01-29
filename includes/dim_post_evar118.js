function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar118))) AS id,
      post_evar118 AS value
    FROM ${tableName}
    WHERE post_evar118 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
