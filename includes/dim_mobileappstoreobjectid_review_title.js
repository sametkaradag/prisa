function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappstoreobjectid.review-title))) AS id,
      mobileappstoreobjectid.review-title AS value
    FROM ${tableName}
    WHERE mobileappstoreobjectid.review-title IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
