function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar35))) AS id,
      post_evar35 AS value
    FROM ${tableName}
    WHERE post_evar35 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
