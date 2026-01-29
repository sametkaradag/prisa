function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar213))) AS id,
      post_evar213 AS value
    FROM ${tableName}
    WHERE post_evar213 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
