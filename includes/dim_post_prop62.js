function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop62))) AS id,
      post_prop62 AS value
    FROM ${tableName}
    WHERE post_prop62 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
