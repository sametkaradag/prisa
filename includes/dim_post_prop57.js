function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop57))) AS id,
      post_prop57 AS value
    FROM ${tableName}
    WHERE post_prop57 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
