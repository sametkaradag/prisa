function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar112))) AS id,
      post_evar112 AS value
    FROM ${tableName}
    WHERE post_evar112 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
