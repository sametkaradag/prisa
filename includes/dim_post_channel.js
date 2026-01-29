function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_channel))) AS id,
      post_channel AS value
    FROM ${tableName}
    WHERE post_channel IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
