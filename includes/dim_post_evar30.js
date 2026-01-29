function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar30))) AS id,
      post_evar30 AS value
    FROM ${tableName}
    WHERE post_evar30 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
