function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(visid_new))) AS id,
      visid_new AS value
    FROM ${tableName}
    WHERE visid_new IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
