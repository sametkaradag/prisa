function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobilemessageid.name))) AS id,
      post_mobilemessageid.name AS value
    FROM ${tableName}
    WHERE post_mobilemessageid.name IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
