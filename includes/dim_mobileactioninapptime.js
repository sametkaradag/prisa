function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileactioninapptime))) AS id,
      mobileactioninapptime AS value
    FROM ${tableName}
    WHERE mobileactioninapptime IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
