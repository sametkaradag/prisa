function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videoadname))) AS id,
      post_videoadname AS value
    FROM ${tableName}
    WHERE post_videoadname IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
