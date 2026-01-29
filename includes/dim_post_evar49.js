function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar49))) AS id,
      post_evar49 AS value
    FROM ${tableName}
    WHERE post_evar49 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
