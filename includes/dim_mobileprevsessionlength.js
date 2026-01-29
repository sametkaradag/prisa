function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileprevsessionlength))) AS id,
      mobileprevsessionlength AS value
    FROM ${tableName}
    WHERE mobileprevsessionlength IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
