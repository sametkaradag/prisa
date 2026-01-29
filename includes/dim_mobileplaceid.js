function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileplaceid))) AS id,
      mobileplaceid AS value
    FROM ${tableName}
    WHERE mobileplaceid IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
