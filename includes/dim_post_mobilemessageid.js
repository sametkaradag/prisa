function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobilemessageid))) AS id,
      post_mobilemessageid AS value
    FROM ${tableName}
    WHERE post_mobilemessageid IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
