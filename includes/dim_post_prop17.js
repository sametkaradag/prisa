function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop17))) AS id,
      post_prop17 AS value
    FROM ${tableName}
    WHERE post_prop17 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
