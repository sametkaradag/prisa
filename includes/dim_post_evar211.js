function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar211))) AS id,
      post_evar211 AS value
    FROM ${tableName}
    WHERE post_evar211 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
