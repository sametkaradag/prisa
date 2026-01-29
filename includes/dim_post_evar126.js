function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar126))) AS id,
      post_evar126 AS value
    FROM ${tableName}
    WHERE post_evar126 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
