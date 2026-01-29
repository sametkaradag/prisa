function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialtermslist_deprecated))) AS id,
      post_socialtermslist_deprecated AS value
    FROM ${tableName}
    WHERE post_socialtermslist_deprecated IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
