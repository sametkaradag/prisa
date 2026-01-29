function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobiledayofweek))) AS id,
      post_mobiledayofweek AS value
    FROM ${tableName}
    WHERE post_mobiledayofweek IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
