function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappstorerank))) AS id,
      mobileappstorerank AS value
    FROM ${tableName}
    WHERE mobileappstorerank IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
