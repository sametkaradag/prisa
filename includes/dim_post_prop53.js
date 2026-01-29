function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop53))) AS id,
      post_prop53 AS value
    FROM ${tableName}
    WHERE post_prop53 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
