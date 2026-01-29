function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_pointofinterestdistance))) AS id,
      post_pointofinterestdistance AS value
    FROM ${tableName}
    WHERE post_pointofinterestdistance IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
