function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappstorepurchases))) AS id,
      mobileappstorepurchases AS value
    FROM ${tableName}
    WHERE mobileappstorepurchases IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
