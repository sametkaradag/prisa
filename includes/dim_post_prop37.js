function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop37))) AS id,
      post_prop37 AS value
    FROM ${tableName}
    WHERE post_prop37 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
