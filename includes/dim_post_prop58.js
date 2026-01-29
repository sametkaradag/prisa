function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop58))) AS id,
      post_prop58 AS value
    FROM ${tableName}
    WHERE post_prop58 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
