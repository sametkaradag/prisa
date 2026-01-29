function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_videomvpd))) AS id,
      post_videomvpd AS value
    FROM ${tableName}
    WHERE post_videomvpd IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
