function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar195))) AS id,
      post_evar195 AS value
    FROM ${tableName}
    WHERE post_evar195 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
