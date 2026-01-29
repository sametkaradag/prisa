function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileplaceentry))) AS id,
      mobileplaceentry AS value
    FROM ${tableName}
    WHERE mobileplaceentry IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
