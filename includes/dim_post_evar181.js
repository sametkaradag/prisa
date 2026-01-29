function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar181))) AS id,
      post_evar181 AS value
    FROM ${tableName}
    WHERE post_evar181 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
