function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop19))) AS id,
      post_prop19 AS value
    FROM ${tableName}
    WHERE post_prop19 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
