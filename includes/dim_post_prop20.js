function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop20))) AS id,
      post_prop20 AS value
    FROM ${tableName}
    WHERE post_prop20 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
