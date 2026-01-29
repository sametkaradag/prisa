function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_pointofinterest))) AS id,
      post_pointofinterest AS value
    FROM ${tableName}
    WHERE post_pointofinterest IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
