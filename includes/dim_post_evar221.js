function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar221))) AS id,
      post_evar221 AS value
    FROM ${tableName}
    WHERE post_evar221 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
