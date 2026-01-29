function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileplaceaccuracy))) AS id,
      mobileplaceaccuracy AS value
    FROM ${tableName}
    WHERE mobileplaceaccuracy IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
