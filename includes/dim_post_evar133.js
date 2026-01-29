function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar133))) AS id,
      post_evar133 AS value
    FROM ${tableName}
    WHERE post_evar133 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
