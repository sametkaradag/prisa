function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobilebeaconproximity))) AS id,
      mobilebeaconproximity AS value
    FROM ${tableName}
    WHERE mobilebeaconproximity IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
