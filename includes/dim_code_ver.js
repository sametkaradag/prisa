function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(code_ver))) AS id,
      code_ver AS value
    FROM ${tableName}
    WHERE code_ver IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
