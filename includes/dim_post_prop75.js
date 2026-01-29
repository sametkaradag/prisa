function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop75))) AS id,
      post_prop75 AS value
    FROM ${tableName}
    WHERE post_prop75 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
