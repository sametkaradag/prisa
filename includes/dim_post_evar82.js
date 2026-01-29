function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar82))) AS id,
      post_evar82 AS value
    FROM ${tableName}
    WHERE post_evar82 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
