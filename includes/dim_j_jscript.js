function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(j_jscript))) AS id,
      j_jscript AS value
    FROM ${tableName}
    WHERE j_jscript IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
