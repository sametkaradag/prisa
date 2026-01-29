function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop30))) AS id,
      post_prop30 AS value
    FROM ${tableName}
    WHERE post_prop30 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
