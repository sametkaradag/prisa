function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileinstalls))) AS id,
      mobileinstalls AS value
    FROM ${tableName}
    WHERE mobileinstalls IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
