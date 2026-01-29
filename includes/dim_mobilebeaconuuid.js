function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobilebeaconuuid))) AS id,
      mobilebeaconuuid AS value
    FROM ${tableName}
    WHERE mobilebeaconuuid IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
