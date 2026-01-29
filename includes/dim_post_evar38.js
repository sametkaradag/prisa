function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar38))) AS id,
      post_evar38 AS value
    FROM ${tableName}
    WHERE post_evar38 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
