function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar250))) AS id,
      post_evar250 AS value
    FROM ${tableName}
    WHERE post_evar250 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
