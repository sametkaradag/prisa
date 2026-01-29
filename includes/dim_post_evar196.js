function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar196))) AS id,
      post_evar196 AS value
    FROM ${tableName}
    WHERE post_evar196 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
