function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar59))) AS id,
      post_evar59 AS value
    FROM ${tableName}
    WHERE post_evar59 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
