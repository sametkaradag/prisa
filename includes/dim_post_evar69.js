function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar69))) AS id,
      post_evar69 AS value
    FROM ${tableName}
    WHERE post_evar69 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
