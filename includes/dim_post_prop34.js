function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop34))) AS id,
      post_prop34 AS value
    FROM ${tableName}
    WHERE post_prop34 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
