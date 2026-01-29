function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar227))) AS id,
      post_evar227 AS value
    FROM ${tableName}
    WHERE post_evar227 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
