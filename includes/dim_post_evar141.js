function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar141))) AS id,
      post_evar141 AS value
    FROM ${tableName}
    WHERE post_evar141 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
