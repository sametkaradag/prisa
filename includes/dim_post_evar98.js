function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar98))) AS id,
      post_evar98 AS value
    FROM ${tableName}
    WHERE post_evar98 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
