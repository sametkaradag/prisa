function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mvvar2))) AS id,
      post_mvvar2 AS value
    FROM ${tableName}
    WHERE post_mvvar2 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
