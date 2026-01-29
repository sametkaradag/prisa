function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileacquisitionclicks))) AS id,
      mobileacquisitionclicks AS value
    FROM ${tableName}
    WHERE mobileacquisitionclicks IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
