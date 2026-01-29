function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar72))) AS id,
      post_evar72 AS value
    FROM ${tableName}
    WHERE post_evar72 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
