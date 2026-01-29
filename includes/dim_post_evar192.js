function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar192))) AS id,
      post_evar192 AS value
    FROM ${tableName}
    WHERE post_evar192 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
