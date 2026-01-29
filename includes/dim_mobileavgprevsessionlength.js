function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileavgprevsessionlength))) AS id,
      mobileavgprevsessionlength AS value
    FROM ${tableName}
    WHERE mobileavgprevsessionlength IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
