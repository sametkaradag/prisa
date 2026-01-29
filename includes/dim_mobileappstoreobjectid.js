function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappstoreobjectid))) AS id,
      mobileappstoreobjectid AS value
    FROM ${tableName}
    WHERE mobileappstoreobjectid IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
