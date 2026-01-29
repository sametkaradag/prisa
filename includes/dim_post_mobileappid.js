function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobileappid))) AS id,
      post_mobileappid AS value
    FROM ${tableName}
    WHERE post_mobileappid IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
