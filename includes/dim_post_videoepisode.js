function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videoepisode))) AS id,
      post_videoepisode AS value
    FROM ${tableName}
    WHERE post_videoepisode IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
