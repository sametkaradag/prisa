function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar176))) AS id,
      post_evar176 AS value
    FROM ${tableName}
    WHERE post_evar176 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
