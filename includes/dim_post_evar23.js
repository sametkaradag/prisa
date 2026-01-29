function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar23))) AS id,
      post_evar23 AS value
    FROM ${tableName}
    WHERE post_evar23 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
