function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappstoreobjectid.appstore-name))) AS id,
      mobileappstoreobjectid.appstore-name AS value
    FROM ${tableName}
    WHERE mobileappstoreobjectid.appstore-name IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
