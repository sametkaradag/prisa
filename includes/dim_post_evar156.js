function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar156))) AS id,
      post_evar156 AS value
    FROM ${tableName}
    WHERE post_evar156 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
