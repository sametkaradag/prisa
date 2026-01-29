function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(va_finder_detail))) AS id,
      va_finder_detail AS value
    FROM ${tableName}
    WHERE va_finder_detail IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
