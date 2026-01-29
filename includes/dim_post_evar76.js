function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar76))) AS id,
      post_evar76 AS value
    FROM ${tableName}
    WHERE post_evar76 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
