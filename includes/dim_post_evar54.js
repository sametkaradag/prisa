function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar54))) AS id,
      post_evar54 AS value
    FROM ${tableName}
    WHERE post_evar54 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
