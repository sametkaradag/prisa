function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop41))) AS id,
      post_prop41 AS value
    FROM ${tableName}
    WHERE post_prop41 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
