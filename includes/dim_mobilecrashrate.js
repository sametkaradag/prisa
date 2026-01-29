function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobilecrashrate))) AS id,
      mobilecrashrate AS value
    FROM ${tableName}
    WHERE mobilecrashrate IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
