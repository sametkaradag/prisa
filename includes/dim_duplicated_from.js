function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(duplicated_from))) AS id,
      duplicated_from AS value
    FROM ${tableName}
    WHERE duplicated_from IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
