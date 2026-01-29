function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobilebeaconminor))) AS id,
      mobilebeaconminor AS value
    FROM ${tableName}
    WHERE mobilebeaconminor IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
