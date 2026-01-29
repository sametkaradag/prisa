function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar128))) AS id,
      post_evar128 AS value
    FROM ${tableName}
    WHERE post_evar128 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
