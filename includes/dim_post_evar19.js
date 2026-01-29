function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar19))) AS id,
      post_evar19 AS value
    FROM ${tableName}
    WHERE post_evar19 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
