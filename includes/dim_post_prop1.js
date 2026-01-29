function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop1))) AS id,
      post_prop1 AS value
    FROM ${tableName}
    WHERE post_prop1 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
