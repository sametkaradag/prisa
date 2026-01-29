function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappstoreobjectid.device-manufacturer))) AS id,
      mobileappstoreobjectid.device-manufacturer AS value
    FROM ${tableName}
    WHERE mobileappstoreobjectid.device-manufacturer IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
