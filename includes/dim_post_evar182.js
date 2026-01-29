function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar182))) AS id,
      post_evar182 AS value
    FROM ${tableName}
    WHERE post_evar182 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
