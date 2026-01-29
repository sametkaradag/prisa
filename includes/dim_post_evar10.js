function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar10))) AS id,
      post_evar10 AS value
    FROM ${tableName}
    WHERE post_evar10 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
