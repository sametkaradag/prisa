function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar123))) AS id,
      post_evar123 AS value
    FROM ${tableName}
    WHERE post_evar123 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
