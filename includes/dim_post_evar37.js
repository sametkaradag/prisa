function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar37))) AS id,
      post_evar37 AS value
    FROM ${tableName}
    WHERE post_evar37 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
