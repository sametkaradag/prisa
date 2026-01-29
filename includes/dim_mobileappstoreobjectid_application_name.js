function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappstoreobjectid.application-name))) AS id,
      mobileappstoreobjectid.application-name AS value
    FROM ${tableName}
    WHERE mobileappstoreobjectid.application-name IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
