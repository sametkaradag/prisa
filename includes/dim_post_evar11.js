function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar11))) AS id,
      post_evar11 AS value
    FROM ${tableName}
    WHERE post_evar11 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
