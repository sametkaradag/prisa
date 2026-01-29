function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar134))) AS id,
      post_evar134 AS value
    FROM ${tableName}
    WHERE post_evar134 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
