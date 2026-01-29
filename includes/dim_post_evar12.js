function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar12))) AS id,
      post_evar12 AS value
    FROM ${tableName}
    WHERE post_evar12 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
