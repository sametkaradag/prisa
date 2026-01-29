function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappstoreobjectid.platform-name-version))) AS id,
      mobileappstoreobjectid.platform-name-version AS value
    FROM ${tableName}
    WHERE mobileappstoreobjectid.platform-name-version IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
