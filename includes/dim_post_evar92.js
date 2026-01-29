function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar92))) AS id,
      post_evar92 AS value
    FROM ${tableName}
    WHERE post_evar92 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
