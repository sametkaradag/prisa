function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar225))) AS id,
      post_evar225 AS value
    FROM ${tableName}
    WHERE post_evar225 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
