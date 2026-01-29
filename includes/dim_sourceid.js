function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(sourceid))) AS id,
      sourceid AS value
    FROM ${tableName}
    WHERE sourceid IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
