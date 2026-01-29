function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar107))) AS id,
      post_evar107 AS value
    FROM ${tableName}
    WHERE post_evar107 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
