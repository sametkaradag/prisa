function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar144))) AS id,
      post_evar144 AS value
    FROM ${tableName}
    WHERE post_evar144 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
