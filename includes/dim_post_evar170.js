function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar170))) AS id,
      post_evar170 AS value
    FROM ${tableName}
    WHERE post_evar170 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
