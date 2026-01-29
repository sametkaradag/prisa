function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar120))) AS id,
      post_evar120 AS value
    FROM ${tableName}
    WHERE post_evar120 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
