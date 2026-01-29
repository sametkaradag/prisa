function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar71))) AS id,
      post_evar71 AS value
    FROM ${tableName}
    WHERE post_evar71 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
