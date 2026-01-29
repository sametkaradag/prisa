function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar97))) AS id,
      post_evar97 AS value
    FROM ${tableName}
    WHERE post_evar97 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
