function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar249))) AS id,
      post_evar249 AS value
    FROM ${tableName}
    WHERE post_evar249 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
