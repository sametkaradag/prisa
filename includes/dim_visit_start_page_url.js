function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(visit_start_page_url))) AS id,
      visit_start_page_url AS value
    FROM ${tableName}
    WHERE visit_start_page_url IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
