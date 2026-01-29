function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar185))) AS id,
      post_evar185 AS value
    FROM ${tableName}
    WHERE post_evar185 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
