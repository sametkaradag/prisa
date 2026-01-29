function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappstoreobjectid.application-version))) AS id,
      mobileappstoreobjectid.application-version AS value
    FROM ${tableName}
    WHERE mobileappstoreobjectid.application-version IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
