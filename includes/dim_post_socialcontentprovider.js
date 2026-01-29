function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialcontentprovider))) AS id,
      post_socialcontentprovider AS value
    FROM ${tableName}
    WHERE post_socialcontentprovider IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
