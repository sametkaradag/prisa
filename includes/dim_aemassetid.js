function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(aemassetid))) AS id,
      aemassetid AS value
    FROM ${tableName}
    WHERE aemassetid IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
