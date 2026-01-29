function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(homepage))) AS id,
      homepage AS value
    FROM ${tableName}
    WHERE homepage IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
