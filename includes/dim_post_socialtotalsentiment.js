function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialtotalsentiment))) AS id,
      post_socialtotalsentiment AS value
    FROM ${tableName}
    WHERE post_socialtotalsentiment IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
