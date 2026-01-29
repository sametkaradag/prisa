function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop21))) AS id,
      post_prop21 AS value
    FROM ${tableName}
    WHERE post_prop21 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
