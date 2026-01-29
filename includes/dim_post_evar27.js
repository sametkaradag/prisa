function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar27))) AS id,
      post_evar27 AS value
    FROM ${tableName}
    WHERE post_evar27 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
