function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop48))) AS id,
      post_prop48 AS value
    FROM ${tableName}
    WHERE post_prop48 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
