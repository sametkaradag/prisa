function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(username))) AS id,
      username AS value
    FROM ${tableName}
    WHERE username IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
