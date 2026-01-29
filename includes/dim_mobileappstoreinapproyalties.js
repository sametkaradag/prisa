function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappstoreinapproyalties))) AS id,
      mobileappstoreinapproyalties AS value
    FROM ${tableName}
    WHERE mobileappstoreinapproyalties IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
