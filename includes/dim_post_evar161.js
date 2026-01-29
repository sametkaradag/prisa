function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar161))) AS id,
      post_evar161 AS value
    FROM ${tableName}
    WHERE post_evar161 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
