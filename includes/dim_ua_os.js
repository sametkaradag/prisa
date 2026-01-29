function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(ua_os))) AS id,
      ua_os AS value
    FROM ${tableName}
    WHERE ua_os IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
