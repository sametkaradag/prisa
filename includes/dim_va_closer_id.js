function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(va_closer_id))) AS id,
      va_closer_id AS value
    FROM ${tableName}
    WHERE va_closer_id IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
