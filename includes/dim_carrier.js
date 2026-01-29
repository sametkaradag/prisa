function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(carrier))) AS id,
      carrier AS value
    FROM ${tableName}
    WHERE carrier IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
