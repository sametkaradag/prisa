function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar138))) AS id,
      post_evar138 AS value
    FROM ${tableName}
    WHERE post_evar138 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
