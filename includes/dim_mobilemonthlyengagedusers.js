function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobilemonthlyengagedusers))) AS id,
      mobilemonthlyengagedusers AS value
    FROM ${tableName}
    WHERE mobilemonthlyengagedusers IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
