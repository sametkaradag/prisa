function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop60))) AS id,
      post_prop60 AS value
    FROM ${tableName}
    WHERE post_prop60 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
