function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobilepushoptin))) AS id,
      post_mobilepushoptin AS value
    FROM ${tableName}
    WHERE post_mobilepushoptin IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
