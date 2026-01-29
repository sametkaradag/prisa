function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialpubcomments))) AS id,
      post_socialpubcomments AS value
    FROM ${tableName}
    WHERE post_socialpubcomments IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
