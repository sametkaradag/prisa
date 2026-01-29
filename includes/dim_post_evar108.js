function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar108))) AS id,
      post_evar108 AS value
    FROM ${tableName}
    WHERE post_evar108 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
