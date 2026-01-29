function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobileosversion))) AS id,
      post_mobileosversion AS value
    FROM ${tableName}
    WHERE post_mobileosversion IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
