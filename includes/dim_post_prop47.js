function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop47))) AS id,
      post_prop47 AS value
    FROM ${tableName}
    WHERE post_prop47 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
