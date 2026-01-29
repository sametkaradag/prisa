function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop7))) AS id,
      post_prop7 AS value
    FROM ${tableName}
    WHERE post_prop7 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
