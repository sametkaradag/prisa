function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop46))) AS id,
      post_prop46 AS value
    FROM ${tableName}
    WHERE post_prop46 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
