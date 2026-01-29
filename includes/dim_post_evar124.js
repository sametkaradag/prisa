function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar124))) AS id,
      post_evar124 AS value
    FROM ${tableName}
    WHERE post_evar124 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
