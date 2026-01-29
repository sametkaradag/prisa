function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_survey))) AS id,
      post_survey AS value
    FROM ${tableName}
    WHERE post_survey IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
