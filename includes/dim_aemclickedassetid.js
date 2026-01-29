function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(aemclickedassetid))) AS id,
      aemclickedassetid AS value
    FROM ${tableName}
    WHERE aemclickedassetid IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
