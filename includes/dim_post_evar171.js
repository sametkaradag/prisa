function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar171))) AS id,
      post_evar171 AS value
    FROM ${tableName}
    WHERE post_evar171 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
