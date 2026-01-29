function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(videoaudiolabel))) AS id,
      videoaudiolabel AS value
    FROM ${tableName}
    WHERE videoaudiolabel IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
