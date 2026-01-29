function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar226))) AS id,
      post_evar226 AS value
    FROM ${tableName}
    WHERE post_evar226 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
