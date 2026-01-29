function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop3))) AS id,
      post_prop3 AS value
    FROM ${tableName}
    WHERE post_prop3 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
