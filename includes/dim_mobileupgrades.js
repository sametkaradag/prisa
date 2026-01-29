function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileupgrades))) AS id,
      mobileupgrades AS value
    FROM ${tableName}
    WHERE mobileupgrades IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
