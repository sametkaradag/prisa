function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar13))) AS id,
      post_evar13 AS value
    FROM ${tableName}
    WHERE post_evar13 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
