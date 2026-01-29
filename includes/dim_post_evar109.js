function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar109))) AS id,
      post_evar109 AS value
    FROM ${tableName}
    WHERE post_evar109 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
