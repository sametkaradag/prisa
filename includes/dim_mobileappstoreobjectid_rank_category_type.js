function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappstoreobjectid.rank-category-type))) AS id,
      mobileappstoreobjectid.rank-category-type AS value
    FROM ${tableName}
    WHERE mobileappstoreobjectid.rank-category-type IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
