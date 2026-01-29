function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappstorerankdivisor))) AS id,
      mobileappstorerankdivisor AS value
    FROM ${tableName}
    WHERE mobileappstorerankdivisor IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
