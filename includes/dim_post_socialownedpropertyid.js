function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialownedpropertyid))) AS id,
      post_socialownedpropertyid AS value
    FROM ${tableName}
    WHERE post_socialownedpropertyid IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
