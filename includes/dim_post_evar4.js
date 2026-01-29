function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar4))) AS id,
      post_evar4 AS value
    FROM ${tableName}
    WHERE post_evar4 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
