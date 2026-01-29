function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(duplicate_events))) AS id,
      duplicate_events AS value
    FROM ${tableName}
    WHERE duplicate_events IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
