function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_cust_visid))) AS id,
      post_cust_visid AS value
    FROM ${tableName}
    WHERE post_cust_visid IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
