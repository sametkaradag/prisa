function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar7))) AS id,
      post_evar7 AS value
    FROM ${tableName}
    WHERE post_evar7 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
