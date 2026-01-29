function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar33))) AS id,
      post_evar33 AS value
    FROM ${tableName}
    WHERE post_evar33 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
