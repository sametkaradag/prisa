function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(va_closer_detail))) AS id,
      va_closer_detail AS value
    FROM ${tableName}
    WHERE va_closer_detail IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
