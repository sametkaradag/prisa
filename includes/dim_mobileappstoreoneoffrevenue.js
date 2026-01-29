function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappstoreoneoffrevenue))) AS id,
      mobileappstoreoneoffrevenue AS value
    FROM ${tableName}
    WHERE mobileappstoreoneoffrevenue IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
