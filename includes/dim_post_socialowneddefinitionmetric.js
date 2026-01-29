function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialowneddefinitionmetric))) AS id,
      post_socialowneddefinitionmetric AS value
    FROM ${tableName}
    WHERE post_socialowneddefinitionmetric IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
