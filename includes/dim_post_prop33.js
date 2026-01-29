function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop33))) AS id,
      post_prop33 AS value
    FROM ${tableName}
    WHERE post_prop33 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
