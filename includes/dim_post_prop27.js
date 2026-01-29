function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop27))) AS id,
      post_prop27 AS value
    FROM ${tableName}
    WHERE post_prop27 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
