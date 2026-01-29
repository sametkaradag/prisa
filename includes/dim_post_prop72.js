function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop72))) AS id,
      post_prop72 AS value
    FROM ${tableName}
    WHERE post_prop72 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
