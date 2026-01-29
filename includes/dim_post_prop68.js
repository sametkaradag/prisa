function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop68))) AS id,
      post_prop68 AS value
    FROM ${tableName}
    WHERE post_prop68 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
