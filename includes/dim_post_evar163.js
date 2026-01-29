function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar163))) AS id,
      post_evar163 AS value
    FROM ${tableName}
    WHERE post_evar163 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
