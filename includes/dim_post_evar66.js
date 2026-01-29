function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar66))) AS id,
      post_evar66 AS value
    FROM ${tableName}
    WHERE post_evar66 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
