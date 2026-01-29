function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop70))) AS id,
      post_prop70 AS value
    FROM ${tableName}
    WHERE post_prop70 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
