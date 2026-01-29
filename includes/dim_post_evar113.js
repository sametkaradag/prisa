function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar113))) AS id,
      post_evar113 AS value
    FROM ${tableName}
    WHERE post_evar113 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
