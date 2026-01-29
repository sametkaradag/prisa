function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar9))) AS id,
      post_evar9 AS value
    FROM ${tableName}
    WHERE post_evar9 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
