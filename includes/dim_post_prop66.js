function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop66))) AS id,
      post_prop66 AS value
    FROM ${tableName}
    WHERE post_prop66 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
