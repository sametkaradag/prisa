function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar132))) AS id,
      post_evar132 AS value
    FROM ${tableName}
    WHERE post_evar132 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
