function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialownedpropertypropertyvsapp))) AS id,
      post_socialownedpropertypropertyvsapp AS value
    FROM ${tableName}
    WHERE post_socialownedpropertypropertyvsapp IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
