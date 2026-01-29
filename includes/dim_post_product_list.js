function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_product_list))) AS id,
      post_product_list AS value
    FROM ${tableName}
    WHERE post_product_list IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
