function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(domain))) AS id,
      domain AS value
    FROM ${tableName}
    WHERE domain IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
