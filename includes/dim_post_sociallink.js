function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_sociallink))) AS id,
      post_sociallink AS value
    FROM ${tableName}
    WHERE post_sociallink IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
