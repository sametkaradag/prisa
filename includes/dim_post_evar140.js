function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar140))) AS id,
      post_evar140 AS value
    FROM ${tableName}
    WHERE post_evar140 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
