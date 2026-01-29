function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobilemessageonline))) AS id,
      post_mobilemessageonline AS value
    FROM ${tableName}
    WHERE post_mobilemessageonline IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
