function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar217))) AS id,
      post_evar217 AS value
    FROM ${tableName}
    WHERE post_evar217 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
