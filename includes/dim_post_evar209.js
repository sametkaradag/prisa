function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar209))) AS id,
      post_evar209 AS value
    FROM ${tableName}
    WHERE post_evar209 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
