function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_adload))) AS id,
      post_adload AS value
    FROM ${tableName}
    WHERE post_adload IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
