function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialassettrackingcode))) AS id,
      post_socialassettrackingcode AS value
    FROM ${tableName}
    WHERE post_socialassettrackingcode IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
