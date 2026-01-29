function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar154))) AS id,
      post_evar154 AS value
    FROM ${tableName}
    WHERE post_evar154 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
