function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop56))) AS id,
      post_prop56 AS value
    FROM ${tableName}
    WHERE post_prop56 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
