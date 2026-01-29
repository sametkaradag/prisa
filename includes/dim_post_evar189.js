function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar189))) AS id,
      post_evar189 AS value
    FROM ${tableName}
    WHERE post_evar189 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
