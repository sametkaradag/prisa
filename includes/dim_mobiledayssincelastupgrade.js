function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobiledayssincelastupgrade))) AS id,
      mobiledayssincelastupgrade AS value
    FROM ${tableName}
    WHERE mobiledayssincelastupgrade IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
