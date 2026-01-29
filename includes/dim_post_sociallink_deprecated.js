function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_sociallink_deprecated))) AS id,
      post_sociallink_deprecated AS value
    FROM ${tableName}
    WHERE post_sociallink_deprecated IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
