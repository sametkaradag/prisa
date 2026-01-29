function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar91))) AS id,
      post_evar91 AS value
    FROM ${tableName}
    WHERE post_evar91 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
