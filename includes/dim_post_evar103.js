function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar103))) AS id,
      post_evar103 AS value
    FROM ${tableName}
    WHERE post_evar103 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
