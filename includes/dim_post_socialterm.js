function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialterm))) AS id,
      post_socialterm AS value
    FROM ${tableName}
    WHERE post_socialterm IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
