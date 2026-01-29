function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar199))) AS id,
      post_evar199 AS value
    FROM ${tableName}
    WHERE post_evar199 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
