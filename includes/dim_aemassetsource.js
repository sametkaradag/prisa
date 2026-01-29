function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(aemassetsource))) AS id,
      aemassetsource AS value
    FROM ${tableName}
    WHERE aemassetsource IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
