function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop14))) AS id,
      post_prop14 AS value
    FROM ${tableName}
    WHERE post_prop14 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
