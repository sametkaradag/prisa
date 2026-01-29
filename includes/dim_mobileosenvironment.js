function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileosenvironment))) AS id,
      mobileosenvironment AS value
    FROM ${tableName}
    WHERE mobileosenvironment IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
