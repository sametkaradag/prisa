function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(service))) AS id,
      service AS value
    FROM ${tableName}
    WHERE service IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
