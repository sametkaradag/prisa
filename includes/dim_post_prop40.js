function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop40))) AS id,
      post_prop40 AS value
    FROM ${tableName}
    WHERE post_prop40 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
