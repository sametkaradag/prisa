function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobilemessagepushoptin))) AS id,
      post_mobilemessagepushoptin AS value
    FROM ${tableName}
    WHERE post_mobilemessagepushoptin IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
