function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar165))) AS id,
      post_evar165 AS value
    FROM ${tableName}
    WHERE post_evar165 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
