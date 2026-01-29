function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobilemessageimpressions))) AS id,
      post_mobilemessageimpressions AS value
    FROM ${tableName}
    WHERE post_mobilemessageimpressions IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
