function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videoadpod))) AS id,
      post_videoadpod AS value
    FROM ${tableName}
    WHERE post_videoadpod IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
