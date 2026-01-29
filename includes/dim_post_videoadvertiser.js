function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videoadvertiser))) AS id,
      post_videoadvertiser AS value
    FROM ${tableName}
    WHERE post_videoadvertiser IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
