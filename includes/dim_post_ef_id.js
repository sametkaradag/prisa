function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_ef_id))) AS id,
      post_ef_id AS value
    FROM ${tableName}
    WHERE post_ef_id IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
