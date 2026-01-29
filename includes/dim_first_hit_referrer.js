function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(first_hit_referrer))) AS id,
      first_hit_referrer AS value
    FROM ${tableName}
    WHERE first_hit_referrer IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
