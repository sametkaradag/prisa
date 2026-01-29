function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialownedpropertyname))) AS id,
      post_socialownedpropertyname AS value
    FROM ${tableName}
    WHERE post_socialownedpropertyname IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
