function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar88))) AS id,
      post_evar88 AS value
    FROM ${tableName}
    WHERE post_evar88 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
