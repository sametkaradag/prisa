function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_campaign))) AS id,
      post_campaign AS value
    FROM ${tableName}
    WHERE post_campaign IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
