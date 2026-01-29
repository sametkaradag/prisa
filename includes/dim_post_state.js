function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_state))) AS id,
      post_state AS value
    FROM ${tableName}
    WHERE post_state IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
