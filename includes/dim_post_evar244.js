function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar244))) AS id,
      post_evar244 AS value
    FROM ${tableName}
    WHERE post_evar244 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
