function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(va_instance_event))) AS id,
      va_instance_event AS value
    FROM ${tableName}
    WHERE va_instance_event IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
