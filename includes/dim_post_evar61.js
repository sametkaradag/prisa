function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar61))) AS id,
      post_evar61 AS value
    FROM ${tableName}
    WHERE post_evar61 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
