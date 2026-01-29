function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_currency))) AS id,
      post_currency AS value
    FROM ${tableName}
    WHERE post_currency IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
