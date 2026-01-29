function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar152))) AS id,
      post_evar152 AS value
    FROM ${tableName}
    WHERE post_evar152 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
