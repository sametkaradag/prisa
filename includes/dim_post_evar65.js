function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar65))) AS id,
      post_evar65 AS value
    FROM ${tableName}
    WHERE post_evar65 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
