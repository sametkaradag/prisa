function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappstoreinapprevenue))) AS id,
      mobileappstoreinapprevenue AS value
    FROM ${tableName}
    WHERE mobileappstoreinapprevenue IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
