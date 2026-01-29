function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop50))) AS id,
      post_prop50 AS value
    FROM ${tableName}
    WHERE post_prop50 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
