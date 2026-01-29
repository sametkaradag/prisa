function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videoadinpod))) AS id,
      post_videoadinpod AS value
    FROM ${tableName}
    WHERE post_videoadinpod IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
