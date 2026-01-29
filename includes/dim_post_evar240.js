function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar240))) AS id,
      post_evar240 AS value
    FROM ${tableName}
    WHERE post_evar240 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
