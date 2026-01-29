function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop49))) AS id,
      post_prop49 AS value
    FROM ${tableName}
    WHERE post_prop49 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
