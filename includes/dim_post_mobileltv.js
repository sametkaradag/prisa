function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobileltv))) AS id,
      post_mobileltv AS value
    FROM ${tableName}
    WHERE post_mobileltv IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
