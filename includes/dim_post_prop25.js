function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop25))) AS id,
      post_prop25 AS value
    FROM ${tableName}
    WHERE post_prop25 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
