function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar127))) AS id,
      post_evar127 AS value
    FROM ${tableName}
    WHERE post_evar127 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
