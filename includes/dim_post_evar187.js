function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar187))) AS id,
      post_evar187 AS value
    FROM ${tableName}
    WHERE post_evar187 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
