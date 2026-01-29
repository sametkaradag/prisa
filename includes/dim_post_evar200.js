function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar200))) AS id,
      post_evar200 AS value
    FROM ${tableName}
    WHERE post_evar200 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
