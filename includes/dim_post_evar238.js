function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar238))) AS id,
      post_evar238 AS value
    FROM ${tableName}
    WHERE post_evar238 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
