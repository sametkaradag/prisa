function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_socialaccountandappids))) AS id,
      post_socialaccountandappids AS value
    FROM ${tableName}
    WHERE post_socialaccountandappids IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
