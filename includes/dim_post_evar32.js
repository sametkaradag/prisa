function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar32))) AS id,
      post_evar32 AS value
    FROM ${tableName}
    WHERE post_evar32 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
