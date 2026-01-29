function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(s_resolution))) AS id,
      s_resolution AS value
    FROM ${tableName}
    WHERE s_resolution IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
