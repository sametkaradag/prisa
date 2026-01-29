function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(ref_domain))) AS id,
      ref_domain AS value
    FROM ${tableName}
    WHERE ref_domain IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
