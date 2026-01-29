function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar207))) AS id,
      post_evar207 AS value
    FROM ${tableName}
    WHERE post_evar207 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
