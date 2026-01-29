function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_zip))) AS id,
      post_zip AS value
    FROM ${tableName}
    WHERE post_zip IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
