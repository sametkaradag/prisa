function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop10))) AS id,
      post_prop10 AS value
    FROM ${tableName}
    WHERE post_prop10 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
