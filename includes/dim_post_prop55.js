function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop55))) AS id,
      post_prop55 AS value
    FROM ${tableName}
    WHERE post_prop55 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
