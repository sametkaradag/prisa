function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar157))) AS id,
      post_evar157 AS value
    FROM ${tableName}
    WHERE post_evar157 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
