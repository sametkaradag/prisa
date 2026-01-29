function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar146))) AS id,
      post_evar146 AS value
    FROM ${tableName}
    WHERE post_evar146 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
