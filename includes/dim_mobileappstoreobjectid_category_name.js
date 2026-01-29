function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappstoreobjectid.category-name))) AS id,
      mobileappstoreobjectid.category-name AS value
    FROM ${tableName}
    WHERE mobileappstoreobjectid.category-name IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
