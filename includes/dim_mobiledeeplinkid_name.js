function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobiledeeplinkid.name))) AS id,
      mobiledeeplinkid.name AS value
    FROM ${tableName}
    WHERE mobiledeeplinkid.name IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
