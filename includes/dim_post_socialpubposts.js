function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialpubposts))) AS id,
      post_socialpubposts AS value
    FROM ${tableName}
    WHERE post_socialpubposts IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
