function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar202))) AS id,
      post_evar202 AS value
    FROM ${tableName}
    WHERE post_evar202 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
