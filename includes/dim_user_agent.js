function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(user_agent))) AS id,
      user_agent AS value
    FROM ${tableName}
    WHERE user_agent IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
