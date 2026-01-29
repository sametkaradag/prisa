function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappstoreobjectid.app-store-user))) AS id,
      mobileappstoreobjectid.app-store-user AS value
    FROM ${tableName}
    WHERE mobileappstoreobjectid.app-store-user IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
