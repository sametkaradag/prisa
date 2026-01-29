function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar22))) AS id,
      post_evar22 AS value
    FROM ${tableName}
    WHERE post_evar22 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
