function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop59))) AS id,
      post_prop59 AS value
    FROM ${tableName}
    WHERE post_prop59 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
