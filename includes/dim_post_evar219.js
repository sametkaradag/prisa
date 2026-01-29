function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar219))) AS id,
      post_evar219 AS value
    FROM ${tableName}
    WHERE post_evar219 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
