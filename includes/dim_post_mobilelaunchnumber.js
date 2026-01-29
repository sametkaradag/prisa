function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobilelaunchnumber))) AS id,
      post_mobilelaunchnumber AS value
    FROM ${tableName}
    WHERE post_mobilelaunchnumber IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
