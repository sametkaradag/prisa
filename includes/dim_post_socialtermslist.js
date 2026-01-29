function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialtermslist))) AS id,
      post_socialtermslist AS value
    FROM ${tableName}
    WHERE post_socialtermslist IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
