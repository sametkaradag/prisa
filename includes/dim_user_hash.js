function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(user_hash))) AS id,
      user_hash AS value
    FROM ${tableName}
    WHERE user_hash IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
