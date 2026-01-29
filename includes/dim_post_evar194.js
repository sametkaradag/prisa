function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar194))) AS id,
      post_evar194 AS value
    FROM ${tableName}
    WHERE post_evar194 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
