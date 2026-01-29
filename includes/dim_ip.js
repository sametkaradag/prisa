function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(ip))) AS id,
      ip AS value
    FROM ${tableName}
    WHERE ip IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
