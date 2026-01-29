function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_transactionid))) AS id,
      post_transactionid AS value
    FROM ${tableName}
    WHERE post_transactionid IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
