function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar203))) AS id,
      post_evar203 AS value
    FROM ${tableName}
    WHERE post_evar203 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
