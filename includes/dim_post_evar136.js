function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar136))) AS id,
      post_evar136 AS value
    FROM ${tableName}
    WHERE post_evar136 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
