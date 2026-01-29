function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobilemessageclicks))) AS id,
      post_mobilemessageclicks AS value
    FROM ${tableName}
    WHERE post_mobilemessageclicks IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
