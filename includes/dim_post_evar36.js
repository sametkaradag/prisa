function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar36))) AS id,
      post_evar36 AS value
    FROM ${tableName}
    WHERE post_evar36 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
