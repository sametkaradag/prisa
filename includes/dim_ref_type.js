function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(ref_type))) AS id,
      ref_type AS value
    FROM ${tableName}
    WHERE ref_type IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
