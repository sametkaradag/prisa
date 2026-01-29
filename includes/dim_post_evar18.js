function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar18))) AS id,
      post_evar18 AS value
    FROM ${tableName}
    WHERE post_evar18 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
