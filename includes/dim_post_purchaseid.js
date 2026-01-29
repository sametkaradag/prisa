function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_purchaseid))) AS id,
      post_purchaseid AS value
    FROM ${tableName}
    WHERE post_purchaseid IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
