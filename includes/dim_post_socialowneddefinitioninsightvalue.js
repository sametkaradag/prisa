function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialowneddefinitioninsightvalue))) AS id,
      post_socialowneddefinitioninsightvalue AS value
    FROM ${tableName}
    WHERE post_socialowneddefinitioninsightvalue IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
