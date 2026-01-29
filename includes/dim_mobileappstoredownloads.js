function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappstoredownloads))) AS id,
      mobileappstoredownloads AS value
    FROM ${tableName}
    WHERE mobileappstoredownloads IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
