function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(plugins))) AS id,
      plugins AS value
    FROM ${tableName}
    WHERE plugins IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
