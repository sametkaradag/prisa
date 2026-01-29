function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar67))) AS id,
      post_evar67 AS value
    FROM ${tableName}
    WHERE post_evar67 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
