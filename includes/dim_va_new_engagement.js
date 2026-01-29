function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(va_new_engagement))) AS id,
      va_new_engagement AS value
    FROM ${tableName}
    WHERE va_new_engagement IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
