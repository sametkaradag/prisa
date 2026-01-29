function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar100))) AS id,
      post_evar100 AS value
    FROM ${tableName}
    WHERE post_evar100 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
