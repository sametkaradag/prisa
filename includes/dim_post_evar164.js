function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar164))) AS id,
      post_evar164 AS value
    FROM ${tableName}
    WHERE post_evar164 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
