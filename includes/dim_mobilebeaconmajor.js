function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobilebeaconmajor))) AS id,
      mobilebeaconmajor AS value
    FROM ${tableName}
    WHERE mobilebeaconmajor IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
