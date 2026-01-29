function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop23))) AS id,
      post_prop23 AS value
    FROM ${tableName}
    WHERE post_prop23 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
