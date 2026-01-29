function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar96))) AS id,
      post_evar96 AS value
    FROM ${tableName}
    WHERE post_evar96 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
