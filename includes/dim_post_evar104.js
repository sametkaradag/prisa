function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar104))) AS id,
      post_evar104 AS value
    FROM ${tableName}
    WHERE post_evar104 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
