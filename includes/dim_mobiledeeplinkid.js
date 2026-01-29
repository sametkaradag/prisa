function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobiledeeplinkid))) AS id,
      mobiledeeplinkid AS value
    FROM ${tableName}
    WHERE mobiledeeplinkid IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
