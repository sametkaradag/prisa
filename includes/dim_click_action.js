function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(click_action))) AS id,
      click_action AS value
    FROM ${tableName}
    WHERE click_action IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
