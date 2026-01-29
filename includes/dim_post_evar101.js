function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar101))) AS id,
      post_evar101 AS value
    FROM ${tableName}
    WHERE post_evar101 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
