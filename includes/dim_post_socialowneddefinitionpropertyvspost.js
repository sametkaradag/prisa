function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialowneddefinitionpropertyvspost))) AS id,
      post_socialowneddefinitionpropertyvspost AS value
    FROM ${tableName}
    WHERE post_socialowneddefinitionpropertyvspost IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
