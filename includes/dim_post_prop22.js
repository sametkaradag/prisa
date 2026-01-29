function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop22))) AS id,
      post_prop22 AS value
    FROM ${tableName}
    WHERE post_prop22 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
