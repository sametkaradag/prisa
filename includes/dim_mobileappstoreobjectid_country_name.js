function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappstoreobjectid.country-name))) AS id,
      mobileappstoreobjectid.country-name AS value
    FROM ${tableName}
    WHERE mobileappstoreobjectid.country-name IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
