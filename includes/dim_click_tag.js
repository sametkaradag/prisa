function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(click_tag))) AS id,
      click_tag AS value
    FROM ${tableName}
    WHERE click_tag IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
