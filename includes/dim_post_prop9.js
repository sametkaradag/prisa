function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop9))) AS id,
      post_prop9 AS value
    FROM ${tableName}
    WHERE post_prop9 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
