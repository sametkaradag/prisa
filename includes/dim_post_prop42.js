function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop42))) AS id,
      post_prop42 AS value
    FROM ${tableName}
    WHERE post_prop42 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
