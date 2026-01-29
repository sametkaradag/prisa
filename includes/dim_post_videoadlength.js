function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videoadlength))) AS id,
      post_videoadlength AS value
    FROM ${tableName}
    WHERE post_videoadlength IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
