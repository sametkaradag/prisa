function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappstoreobjectid.in-app-name))) AS id,
      mobileappstoreobjectid.in-app-name AS value
    FROM ${tableName}
    WHERE mobileappstoreobjectid.in-app-name IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
