function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(namespace))) AS id,
      namespace AS value
    FROM ${tableName}
    WHERE namespace IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
