function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop38))) AS id,
      post_prop38 AS value
    FROM ${tableName}
    WHERE post_prop38 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
