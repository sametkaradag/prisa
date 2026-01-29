function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar94))) AS id,
      post_evar94 AS value
    FROM ${tableName}
    WHERE post_evar94 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
