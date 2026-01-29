function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar232))) AS id,
      post_evar232 AS value
    FROM ${tableName}
    WHERE post_evar232 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
