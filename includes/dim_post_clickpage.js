function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_clickpage))) AS id,
      post_clickpage AS value
    FROM ${tableName}
    WHERE post_clickpage IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
