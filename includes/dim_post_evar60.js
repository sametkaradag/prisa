function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar60))) AS id,
      post_evar60 AS value
    FROM ${tableName}
    WHERE post_evar60 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
