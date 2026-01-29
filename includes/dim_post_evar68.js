function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar68))) AS id,
      post_evar68 AS value
    FROM ${tableName}
    WHERE post_evar68 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
