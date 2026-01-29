function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialpubsubscribers))) AS id,
      post_socialpubsubscribers AS value
    FROM ${tableName}
    WHERE post_socialpubsubscribers IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
