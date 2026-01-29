function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(accept_language))) AS id,
      accept_language AS value
    FROM ${tableName}
    WHERE accept_language IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
