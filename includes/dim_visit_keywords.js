function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(visit_keywords))) AS id,
      visit_keywords AS value
    FROM ${tableName}
    WHERE visit_keywords IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
