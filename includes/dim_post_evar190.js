function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar190))) AS id,
      post_evar190 AS value
    FROM ${tableName}
    WHERE post_evar190 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
