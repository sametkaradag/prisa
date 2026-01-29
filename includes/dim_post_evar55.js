function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar55))) AS id,
      post_evar55 AS value
    FROM ${tableName}
    WHERE post_evar55 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
