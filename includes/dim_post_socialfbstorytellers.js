function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialfbstorytellers))) AS id,
      post_socialfbstorytellers AS value
    FROM ${tableName}
    WHERE post_socialfbstorytellers IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
