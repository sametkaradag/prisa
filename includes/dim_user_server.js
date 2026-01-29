function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(user_server))) AS id,
      user_server AS value
    FROM ${tableName}
    WHERE user_server IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
