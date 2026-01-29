function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar150))) AS id,
      post_evar150 AS value
    FROM ${tableName}
    WHERE post_evar150 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
