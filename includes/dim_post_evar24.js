function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar24))) AS id,
      post_evar24 AS value
    FROM ${tableName}
    WHERE post_evar24 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
