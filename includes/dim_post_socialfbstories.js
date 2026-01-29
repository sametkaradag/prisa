function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialfbstories))) AS id,
      post_socialfbstories AS value
    FROM ${tableName}
    WHERE post_socialfbstories IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
