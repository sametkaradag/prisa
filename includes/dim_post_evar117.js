function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar117))) AS id,
      post_evar117 AS value
    FROM ${tableName}
    WHERE post_evar117 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
