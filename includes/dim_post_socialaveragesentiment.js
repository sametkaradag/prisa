function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialaveragesentiment))) AS id,
      post_socialaveragesentiment AS value
    FROM ${tableName}
    WHERE post_socialaveragesentiment IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
