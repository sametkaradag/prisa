function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar147))) AS id,
      post_evar147 AS value
    FROM ${tableName}
    WHERE post_evar147 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
