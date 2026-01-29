function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop4))) AS id,
      post_prop4 AS value
    FROM ${tableName}
    WHERE post_prop4 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
