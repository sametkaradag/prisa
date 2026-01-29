function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar247))) AS id,
      post_evar247 AS value
    FROM ${tableName}
    WHERE post_evar247 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
