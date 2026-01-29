function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar166))) AS id,
      post_evar166 AS value
    FROM ${tableName}
    WHERE post_evar166 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
