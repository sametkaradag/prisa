function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(videostreamtype))) AS id,
      videostreamtype AS value
    FROM ${tableName}
    WHERE videostreamtype IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
