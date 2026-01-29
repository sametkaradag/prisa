function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar47))) AS id,
      post_evar47 AS value
    FROM ${tableName}
    WHERE post_evar47 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
