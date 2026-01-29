function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar159))) AS id,
      post_evar159 AS value
    FROM ${tableName}
    WHERE post_evar159 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
