function query(filter, tableName) {
  return `
    SELECT DISTINCT
      FARM_FINGERPRINT(LOWER(TRIM(post_evar158))) AS id,
      post_evar158 AS value
    FROM ${tableName}
    WHERE post_evar158 IS NOT NULL
    ${filter}
  `;
}

module.exports = { query };
