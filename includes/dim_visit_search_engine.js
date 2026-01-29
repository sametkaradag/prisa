function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(visit_search_engine))) AS id,
      visit_search_engine AS value
    FROM ${tableName}
    WHERE visit_search_engine IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
