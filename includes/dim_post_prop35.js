function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop35))) AS id,
      post_prop35 AS value
    FROM ${tableName}
    WHERE post_prop35 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
