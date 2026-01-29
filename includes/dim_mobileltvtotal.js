function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileltvtotal))) AS id,
      mobileltvtotal AS value
    FROM ${tableName}
    WHERE mobileltvtotal IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
