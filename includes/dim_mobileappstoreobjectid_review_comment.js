function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappstoreobjectid.review-comment))) AS id,
      mobileappstoreobjectid.review-comment AS value
    FROM ${tableName}
    WHERE mobileappstoreobjectid.review-comment IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
