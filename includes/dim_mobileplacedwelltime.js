function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(mobileplacedwelltime))) AS id,
      mobileplacedwelltime AS value
    FROM ${tableName}
    WHERE mobileplacedwelltime IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
