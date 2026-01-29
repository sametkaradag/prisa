function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar105))) AS id,
      post_evar105 AS value
    FROM ${tableName}
    WHERE post_evar105 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
