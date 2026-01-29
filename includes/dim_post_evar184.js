function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar184))) AS id,
      post_evar184 AS value
    FROM ${tableName}
    WHERE post_evar184 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
