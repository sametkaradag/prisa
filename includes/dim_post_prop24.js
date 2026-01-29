function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop24))) AS id,
      post_prop24 AS value
    FROM ${tableName}
    WHERE post_prop24 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
