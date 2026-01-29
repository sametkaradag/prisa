function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop26))) AS id,
      post_prop26 AS value
    FROM ${tableName}
    WHERE post_prop26 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
