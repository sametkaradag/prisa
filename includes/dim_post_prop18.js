function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_prop18))) AS id,
      post_prop18 AS value
    FROM ${tableName}
    WHERE post_prop18 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
