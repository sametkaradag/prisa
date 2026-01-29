function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videoadplayername))) AS id,
      post_videoadplayername AS value
    FROM ${tableName}
    WHERE post_videoadplayername IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
