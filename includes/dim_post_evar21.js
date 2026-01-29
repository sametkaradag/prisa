function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar21))) AS id,
      post_evar21 AS value
    FROM ${tableName}
    WHERE post_evar21 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
