function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileappstoreavgrating))) AS id,
      mobileappstoreavgrating AS value
    FROM ${tableName}
    WHERE mobileappstoreavgrating IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
