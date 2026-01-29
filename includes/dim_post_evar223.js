function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar223))) AS id,
      post_evar223 AS value
    FROM ${tableName}
    WHERE post_evar223 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
