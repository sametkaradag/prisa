function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappstoreratingdivisor))) AS id,
      mobileappstoreratingdivisor AS value
    FROM ${tableName}
    WHERE mobileappstoreratingdivisor IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
