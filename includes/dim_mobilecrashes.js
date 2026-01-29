function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobilecrashes))) AS id,
      mobilecrashes AS value
    FROM ${tableName}
    WHERE mobilecrashes IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
