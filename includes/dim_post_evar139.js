function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar139))) AS id,
      post_evar139 AS value
    FROM ${tableName}
    WHERE post_evar139 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
