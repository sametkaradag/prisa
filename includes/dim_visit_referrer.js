function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(visit_referrer))) AS id,
      visit_referrer AS value
    FROM ${tableName}
    WHERE visit_referrer IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
