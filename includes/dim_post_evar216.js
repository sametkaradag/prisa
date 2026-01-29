function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar216))) AS id,
      post_evar216 AS value
    FROM ${tableName}
    WHERE post_evar216 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
