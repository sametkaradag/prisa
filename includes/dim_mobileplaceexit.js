function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileplaceexit))) AS id,
      mobileplaceexit AS value
    FROM ${tableName}
    WHERE mobileplaceexit IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
