function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar51))) AS id,
      post_evar51 AS value
    FROM ${tableName}
    WHERE post_evar51 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
