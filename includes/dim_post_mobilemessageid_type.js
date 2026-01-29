function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobilemessageid.type))) AS id,
      post_mobilemessageid.type AS value
    FROM ${tableName}
    WHERE post_mobilemessageid.type IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
