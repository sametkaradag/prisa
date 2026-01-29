function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar193))) AS id,
      post_evar193 AS value
    FROM ${tableName}
    WHERE post_evar193 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
