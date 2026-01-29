function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialinteractiontype))) AS id,
      post_socialinteractiontype AS value
    FROM ${tableName}
    WHERE post_socialinteractiontype IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
