function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(visit_ref_type))) AS id,
      visit_ref_type AS value
    FROM ${tableName}
    WHERE visit_ref_type IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
