function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar188))) AS id,
      post_evar188 AS value
    FROM ${tableName}
    WHERE post_evar188 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
