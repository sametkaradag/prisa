function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar28))) AS id,
      post_evar28 AS value
    FROM ${tableName}
    WHERE post_evar28 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
