function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar155))) AS id,
      post_evar155 AS value
    FROM ${tableName}
    WHERE post_evar155 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
