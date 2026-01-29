function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobilelaunchessincelastupgrade))) AS id,
      mobilelaunchessincelastupgrade AS value
    FROM ${tableName}
    WHERE mobilelaunchessincelastupgrade IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
