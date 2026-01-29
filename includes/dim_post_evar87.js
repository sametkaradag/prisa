function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar87))) AS id,
      post_evar87 AS value
    FROM ${tableName}
    WHERE post_evar87 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
