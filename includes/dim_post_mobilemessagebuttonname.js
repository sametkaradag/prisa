function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobilemessagebuttonname))) AS id,
      post_mobilemessagebuttonname AS value
    FROM ${tableName}
    WHERE post_mobilemessagebuttonname IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
