function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(resolution))) AS id,
      resolution AS value
    FROM ${tableName}
    WHERE resolution IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
