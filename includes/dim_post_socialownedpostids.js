function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialownedpostids))) AS id,
      post_socialownedpostids AS value
    FROM ${tableName}
    WHERE post_socialownedpostids IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
