function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappstoreobjectid.region-name))) AS id,
      mobileappstoreobjectid.region-name AS value
    FROM ${tableName}
    WHERE mobileappstoreobjectid.region-name IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
