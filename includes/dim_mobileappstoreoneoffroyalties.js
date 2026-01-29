function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappstoreoneoffroyalties))) AS id,
      mobileappstoreoneoffroyalties AS value
    FROM ${tableName}
    WHERE mobileappstoreoneoffroyalties IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
