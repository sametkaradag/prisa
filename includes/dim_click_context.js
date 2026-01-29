function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(click_context))) AS id,
      click_context AS value
    FROM ${tableName}
    WHERE click_context IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
