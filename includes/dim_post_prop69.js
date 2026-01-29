function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop69))) AS id,
      post_prop69 AS value
    FROM ${tableName}
    WHERE post_prop69 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
