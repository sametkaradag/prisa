function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar122))) AS id,
      post_evar122 AS value
    FROM ${tableName}
    WHERE post_evar122 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
