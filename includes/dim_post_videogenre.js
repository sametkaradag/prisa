function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videogenre))) AS id,
      post_videogenre AS value
    FROM ${tableName}
    WHERE post_videogenre IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
