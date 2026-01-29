function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar8))) AS id,
      post_evar8 AS value
    FROM ${tableName}
    WHERE post_evar8 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
