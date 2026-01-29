function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(product_merchandising))) AS id,
      product_merchandising AS value
    FROM ${tableName}
    WHERE product_merchandising IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
