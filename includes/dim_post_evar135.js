function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar135))) AS id,
      post_evar135 AS value
    FROM ${tableName}
    WHERE post_evar135 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
