function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar114))) AS id,
      post_evar114 AS value
    FROM ${tableName}
    WHERE post_evar114 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
