function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar205))) AS id,
      post_evar205 AS value
    FROM ${tableName}
    WHERE post_evar205 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
