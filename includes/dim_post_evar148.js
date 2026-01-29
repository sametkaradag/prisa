function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar148))) AS id,
      post_evar148 AS value
    FROM ${tableName}
    WHERE post_evar148 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
