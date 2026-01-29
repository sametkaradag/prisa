function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar58))) AS id,
      post_evar58 AS value
    FROM ${tableName}
    WHERE post_evar58 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
