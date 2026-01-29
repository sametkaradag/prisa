function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar153))) AS id,
      post_evar153 AS value
    FROM ${tableName}
    WHERE post_evar153 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
