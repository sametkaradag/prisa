function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileactiontotaltime))) AS id,
      mobileactiontotaltime AS value
    FROM ${tableName}
    WHERE mobileactiontotaltime IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
