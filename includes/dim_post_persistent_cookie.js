function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_persistent_cookie))) AS id,
      post_persistent_cookie AS value
    FROM ${tableName}
    WHERE post_persistent_cookie IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
