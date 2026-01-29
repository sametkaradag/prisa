function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialpageviews))) AS id,
      post_socialpageviews AS value
    FROM ${tableName}
    WHERE post_socialpageviews IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
