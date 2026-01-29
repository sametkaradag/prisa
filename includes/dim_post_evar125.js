function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar125))) AS id,
      post_evar125 AS value
    FROM ${tableName}
    WHERE post_evar125 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
