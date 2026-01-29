function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar137))) AS id,
      post_evar137 AS value
    FROM ${tableName}
    WHERE post_evar137 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
