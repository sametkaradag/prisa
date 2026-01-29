function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialowneddefinitioninsighttype))) AS id,
      post_socialowneddefinitioninsighttype AS value
    FROM ${tableName}
    WHERE post_socialowneddefinitioninsighttype IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
