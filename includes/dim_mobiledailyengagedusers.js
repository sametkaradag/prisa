function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobiledailyengagedusers))) AS id,
      mobiledailyengagedusers AS value
    FROM ${tableName}
    WHERE mobiledailyengagedusers IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
