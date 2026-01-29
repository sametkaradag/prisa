function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_sociallatlong))) AS id,
      post_sociallatlong AS value
    FROM ${tableName}
    WHERE post_sociallatlong IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
