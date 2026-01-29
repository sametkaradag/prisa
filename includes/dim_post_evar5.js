function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar5))) AS id,
      post_evar5 AS value
    FROM ${tableName}
    WHERE post_evar5 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
