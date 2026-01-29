function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialaveragesentiment_deprecated))) AS id,
      post_socialaveragesentiment_deprecated AS value
    FROM ${tableName}
    WHERE post_socialaveragesentiment_deprecated IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
