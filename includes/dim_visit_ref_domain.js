function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(visit_ref_domain))) AS id,
      visit_ref_domain AS value
    FROM ${tableName}
    WHERE visit_ref_domain IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
