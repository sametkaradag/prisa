function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar20))) AS id,
      post_evar20 AS value
    FROM ${tableName}
    WHERE post_evar20 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
