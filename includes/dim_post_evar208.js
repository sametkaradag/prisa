function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar208))) AS id,
      post_evar208 AS value
    FROM ${tableName}
    WHERE post_evar208 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
