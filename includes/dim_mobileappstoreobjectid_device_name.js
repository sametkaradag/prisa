function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappstoreobjectid.device-name))) AS id,
      mobileappstoreobjectid.device-name AS value
    FROM ${tableName}
    WHERE mobileappstoreobjectid.device-name IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
