function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop61))) AS id,
      post_prop61 AS value
    FROM ${tableName}
    WHERE post_prop61 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
