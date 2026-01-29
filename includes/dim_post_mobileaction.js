function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobileaction))) AS id,
      post_mobileaction AS value
    FROM ${tableName}
    WHERE post_mobileaction IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
