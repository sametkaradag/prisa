function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialinteractioncount))) AS id,
      post_socialinteractioncount AS value
    FROM ${tableName}
    WHERE post_socialinteractioncount IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
