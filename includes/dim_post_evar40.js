function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar40))) AS id,
      post_evar40 AS value
    FROM ${tableName}
    WHERE post_evar40 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
