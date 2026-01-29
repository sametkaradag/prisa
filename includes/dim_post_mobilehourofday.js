function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_mobilehourofday))) AS id,
      post_mobilehourofday AS value
    FROM ${tableName}
    WHERE post_mobilehourofday IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
