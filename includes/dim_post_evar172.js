function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar172))) AS id,
      post_evar172 AS value
    FROM ${tableName}
    WHERE post_evar172 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
