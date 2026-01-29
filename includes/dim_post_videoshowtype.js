function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videoshowtype))) AS id,
      post_videoshowtype AS value
    FROM ${tableName}
    WHERE post_videoshowtype IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
