function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialpubrecommends))) AS id,
      post_socialpubrecommends AS value
    FROM ${tableName}
    WHERE post_socialpubrecommends IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
