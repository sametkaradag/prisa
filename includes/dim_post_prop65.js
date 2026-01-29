function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop65))) AS id,
      post_prop65 AS value
    FROM ${tableName}
    WHERE post_prop65 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
