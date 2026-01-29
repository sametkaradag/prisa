function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(ct_connect_type))) AS id,
      ct_connect_type AS value
    FROM ${tableName}
    WHERE ct_connect_type IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
