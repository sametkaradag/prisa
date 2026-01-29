function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar236))) AS id,
      post_evar236 AS value
    FROM ${tableName}
    WHERE post_evar236 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
