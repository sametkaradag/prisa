function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar42))) AS id,
      post_evar42 AS value
    FROM ${tableName}
    WHERE post_evar42 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
