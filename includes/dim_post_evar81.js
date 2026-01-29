function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar81))) AS id,
      post_evar81 AS value
    FROM ${tableName}
    WHERE post_evar81 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
