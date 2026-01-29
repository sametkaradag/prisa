function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar6))) AS id,
      post_evar6 AS value
    FROM ${tableName}
    WHERE post_evar6 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
