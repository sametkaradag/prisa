function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileplacecategory))) AS id,
      mobileplacecategory AS value
    FROM ${tableName}
    WHERE mobileplacecategory IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
