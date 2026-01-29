function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar229))) AS id,
      post_evar229 AS value
    FROM ${tableName}
    WHERE post_evar229 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
