function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar79))) AS id,
      post_evar79 AS value
    FROM ${tableName}
    WHERE post_evar79 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
