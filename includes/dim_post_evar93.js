function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar93))) AS id,
      post_evar93 AS value
    FROM ${tableName}
    WHERE post_evar93 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
