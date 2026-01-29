function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappstorerating))) AS id,
      mobileappstorerating AS value
    FROM ${tableName}
    WHERE mobileappstorerating IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
