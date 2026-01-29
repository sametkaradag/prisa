function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(ip2))) AS id,
      ip2 AS value
    FROM ${tableName}
    WHERE ip2 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
