function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(p_plugins))) AS id,
      p_plugins AS value
    FROM ${tableName}
    WHERE p_plugins IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
