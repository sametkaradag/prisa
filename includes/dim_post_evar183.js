function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar183))) AS id,
      post_evar183 AS value
    FROM ${tableName}
    WHERE post_evar183 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
