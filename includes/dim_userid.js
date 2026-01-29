function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(userid))) AS id,
      userid AS value
    FROM ${tableName}
    WHERE userid IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
