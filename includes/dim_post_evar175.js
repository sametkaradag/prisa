function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar175))) AS id,
      post_evar175 AS value
    FROM ${tableName}
    WHERE post_evar175 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
