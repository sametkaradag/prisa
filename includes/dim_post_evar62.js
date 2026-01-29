function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar62))) AS id,
      post_evar62 AS value
    FROM ${tableName}
    WHERE post_evar62 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
