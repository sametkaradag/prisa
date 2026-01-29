function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobileinstalldate))) AS id,
      post_mobileinstalldate AS value
    FROM ${tableName}
    WHERE post_mobileinstalldate IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
