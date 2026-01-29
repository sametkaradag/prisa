function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_referrer))) AS id,
      post_referrer AS value
    FROM ${tableName}
    WHERE post_referrer IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
