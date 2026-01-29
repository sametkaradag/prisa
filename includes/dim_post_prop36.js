function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop36))) AS id,
      post_prop36 AS value
    FROM ${tableName}
    WHERE post_prop36 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
