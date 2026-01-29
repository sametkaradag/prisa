function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar57))) AS id,
      post_evar57 AS value
    FROM ${tableName}
    WHERE post_evar57 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
